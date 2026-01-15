import { ACTIONS_CORS_HEADERS, ActionGetResponse, ActionPostRequest, ActionPostResponse, createPostResponse } from "@solana/actions";
import { Connection, PublicKey, SystemProgram, Transaction, clusterApiUrl } from "@solana/web3.js";

// GET REQUEST: Returns Metadata for the Blink (Twitter Card)
export async function GET(request: Request) {
    const response: ActionGetResponse = {
        icon: new URL("/icon.png", request.url).toString(), // Ensure icon.png exists in public folder
        label: "Send Shielded Tip",
        title: "GhostPay - Private Payments",
        description: "Send SOL anonymously to this creator. Powered by Privacy Cash & Arcium.",
        links: {
            actions: [
                {
                    label: "Send 0.1 SOL",
                    href: "/api/actions/pay?amount=0.1",
                    type: "transaction"
                },
                {
                    label: "Send 0.5 SOL",
                    href: "/api/actions/pay?amount=0.5",
                    type: "transaction"
                },
                {
                    label: "Send Custom Amount",
                    href: "/api/actions/pay?amount={amount}",
                    type: "transaction",
                    parameters: [
                        {
                            name: "amount",
                            label: "Enter SOL amount"
                        }
                    ]
                }
            ],
        },
    };

    return Response.json(response, {
        headers: ACTIONS_CORS_HEADERS,
    });
}

export const OPTIONS = GET;

// POST REQUEST: Constructs the Transaction
export async function POST(request: Request) {
    try {
        const url = new URL(request.url);
        const amountParam = url.searchParams.get("amount") || "0.1";
        let amount = parseFloat(amountParam);

        const body: ActionPostRequest = await request.json();

        // Validate Account
        let account: PublicKey;
        try {
            account = new PublicKey(body.account);
        } catch (err) {
            return new Response('Invalid "account" provided', {
                status: 400,
                headers: ACTIONS_CORS_HEADERS,
            });
        }

        // Connect to Solana
        const connection = new Connection(clusterApiUrl("devnet"));
        const sender = account;

        // Privacy Pool Address (Placeholder)
        const privacyPool = new PublicKey("GhostPayPool1111111111111111111111111111111");

        // Construct Transaction
        // NOTE: In a full implementation, we would construct the ZK-proof instructions here.
        // For the Blink, we currently facilitate a transfer to the pool which would handle the shielding.
        const transaction = new Transaction().add(
            SystemProgram.transfer({
                fromPubkey: sender,
                toPubkey: privacyPool,
                lamports: amount * 1000000000,
            })
        );

        transaction.feePayer = sender;
        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;

        const payload: ActionPostResponse = await createPostResponse({
            fields: {
                transaction,
                message: `Sent ${amount} SOL anonymously via GhostPay`,
                type: "transaction"
            },
            // signers: [] // No extra signers needed
        });

        return Response.json(payload, {
            headers: ACTIONS_CORS_HEADERS,
        });
    } catch (err) {
        console.error(err);
        return Response.json("An unknown error occurred", { status: 500 });
    }
}
