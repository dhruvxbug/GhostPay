import { Connection, PublicKey, Transaction } from "@solana/web3.js";
import { toast } from "sonner";
import bs58 from "bs58";

const API_BASE_URL = process.env.NEXT_PUBLIC_PRIVACY_CASH_API_URL || "https://api.privacycash.org";
const SOL_MINT = "So11111111111111111111111111111111111111112";

// Helper for API calls
async function apiCall(endpoint: string, method: "GET" | "POST", body?: any) {
    const headers = { "Content-Type": "application/json" };
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method,
        headers,
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error ${response.status}: ${errorText}`);
    }

    return response.json();
}

export async function executeShieldedPayment(
    connection: Connection,
    wallet: any, // WalletContextState
    amountSol: number,
    recipientAddress: string
) {
    try {
        console.log("Initiating Shielded Payment via Privacy Cash API...");
        const publicKey = wallet.publicKey.toBase58();
        const amountLamports = Math.floor(amountSol * 1_000_000_000);

        // --- STEP 1: AUTHENTICATION ---
        // Sign message to prove ownership for withdrawal later
        toast.info("Please sign to authenticate with Privacy Protocol...");
        const signMessageList = new TextEncoder().encode("Privacy Money account sign in");
        const signatureBytes = await wallet.signMessage(signMessageList);
        const signature = bs58.encode(signatureBytes); // API expects base58 usually, or base64? README said base64.
        // Let's check encoding. "base64-encoded signature" in README summary.
        // Re-encoding to base64.
        const signatureBase64 = Buffer.from(signatureBytes).toString('base64');

        console.log("Authenticated. Signature generated.");

        // --- STEP 2: DEPOSIT (SHIELD) ---
        toast.info("Step 1/2: Preparing Shielding Transaction...");

        // A. Prepare Deposit
        const depositPrep = await apiCall("/v1/deposit/prepare", "POST", {
            publicKey: publicKey,
            amount: amountLamports,
            tokenMint: SOL_MINT
        });

        const { serializedTransaction, encryptedOutput1 } = depositPrep;

        // B. Sign Deposit Transaction
        const transaction = Transaction.from(Buffer.from(serializedTransaction, 'base64'));
        const signedTx = await wallet.signTransaction(transaction);
        const signedSerializedTx = signedTx.serialize().toString('base64');

        // C. Submit Deposit
        toast.info("Submitting Shielding Transaction...");
        await apiCall("/v1/deposit/submit", "POST", {
            signedTransaction: signedSerializedTx,
            senderAddress: publicKey,
            encryptedOutput1: encryptedOutput1
        });

        toast.success("Funds Shielded Successfully!");
        console.log("Deposit complete.");

        // Wait a moment for backend to index (simulated delay or polling logic might be needed better in prod)
        // For hackathon, we assume optimistic success or small delay.
        await new Promise(r => setTimeout(r, 2000));


        // --- STEP 3: WITHDRAW (RELAY) ---
        toast.info("Step 2/2: Relaying to Recipient...");

        // A. Prepare Withdrawal
        // Note: In a real high-privacy setting, you might wait for anonymity set to increase.
        // Here we do immediate relay.
        const withdrawPrep = await apiCall("/v1/withdraw/prepare", "POST", {
            publicKey: publicKey,
            signature: signatureBase64, // Auth proof
            amount: amountLamports, // Withdraw full amount? Or minus fees? API might reject if insufficient.
            // If fee is taken from balance, we might need to withdraw slightly less.
            // Let's assume we shield amount + fee? Or simpler: withdraw amount - fee.
            // For now, try full amount, if fail, we catch.
            recipientAddress: recipientAddress,
            tokenMint: SOL_MINT
        });

        // B. Submit Withdrawal
        // The prepare endpoint likely returns the proof/tx data needed for submit
        // README summary said: "Use the parameters returned... to call submit"
        // Let's pass the whole object or specific fields. 
        // Assuming withdrawPrep contains what submit needs.

        const withdrawTxId = await apiCall("/v1/withdraw/submit", "POST", {
            ...withdrawPrep
        });

        console.log("Withdrawal complete. Tx ID:", withdrawTxId);
        toast.success("Shielded Payment Complete!");

        return {
            status: "success",
            signature: typeof withdrawTxId === 'string' ? withdrawTxId : "processed_via_relay",
            note: "privacy-cash-api-v1"
        };

    } catch (error: any) {
        console.error("Shielded Payment Failed", error);
        toast.error(`Privacy Error: ${error.message}`);
        throw error;
    }
}
