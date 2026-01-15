"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, ShieldCheck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { rangeClient } from "@/lib/range";
import { encryptMessage } from "@/lib/arcium";
import { executeShieldedPayment } from "@/lib/privacy-cash";
import { motion } from "framer-motion";

export default function PayPage() {
    const params = useParams();
    const { publicKey } = useWallet();
    const { connection } = useConnection();

    const creatorId = params.id as string;

    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "checking" | "encrypting" | "shielding" | "success" | "blocked">("idle");
    const [isBlocked, setIsBlocked] = useState(false);

    // GATEKEEPER: Real-time Compliance Check
    useEffect(() => {
        const checkCompliance = async () => {
            if (publicKey) {
                setStatus("checking");
                const { isSafe, riskScore } = await rangeClient.validateCompliance(publicKey.toBase58());

                if (!isSafe) {
                    setIsBlocked(true);
                    setStatus("blocked");
                    toast.error(`Wallet Blocked: Risk Score ${riskScore}`);
                } else {
                    setIsBlocked(false);
                    setStatus("idle");
                }
            }
        };

        checkCompliance();
    }, [publicKey]);

    const handlePay = async () => {
        if (!publicKey || !amount || isBlocked) return;

        try {
            setIsLoading(true);

            // Double-check Compliance (Optional but recommended)
            if (isBlocked) {
                toast.error("Transaction Blocked");
                return;
            }

            // 2. Encryption (Arcium)
            setStatus("encrypting");
            toast.info("Encrypting message via Arcium Confidential Computing...");
            const encryptedMsg = await encryptMessage(message);
            console.log("Encrypted Msg:", encryptedMsg);
            toast.success("Message Encrypted");

            // 3. Shielded Payment (Privacy Cash)
            setStatus("shielding");
            toast.info("Shielding funds via Privacy Cash...");
            const tx = await executeShieldedPayment(connection, publicKey, parseFloat(amount), creatorId);

            setStatus("success");
            toast.success("Payment Sent Anonymously!");

        } catch (err) {
            console.error(err);
            toast.error("Transaction Failed");
            setStatus("idle");
        } finally {
            setIsLoading(false);
        }
    };

    if (status === "success") {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4 selection:bg-cyan-500">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md w-full bg-zinc-900 border-4 border-cyan-400 rounded-[2rem] p-8 shadow-[8px_8px_0px_0px_rgba(34,211,238,1)]"
                >
                    <div className="text-center space-y-6">
                        <div className="mx-auto bg-cyan-400 w-24 h-24 rounded-full flex items-center justify-center border-4 border-black">
                            <ShieldCheck className="w-12 h-12 text-black" />
                        </div>
                        <h2 className="text-4xl font-black text-white uppercase transform -rotate-2">
                            Shielded!
                        </h2>
                        <p className="text-zinc-400 font-mono">Your transaction has been mixed and sent to the creator. No traces left.</p>

                        <div className="bg-black p-4 rounded-xl border border-zinc-800">
                            <div className="flex justify-between text-sm mb-2 font-mono">
                                <span className="text-zinc-500">PRIVACY SCORE</span>
                                <span className="text-cyan-400 font-bold">100/100</span>
                            </div>
                            <div className="h-4 w-full bg-zinc-800 rounded-full overflow-hidden border border-zinc-700">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                    className="h-full bg-cyan-400 w-full"
                                />
                            </div>
                        </div>

                        <Button onClick={() => window.location.reload()} className="w-full bg-white hover:bg-gray-200 text-black font-black text-lg h-14 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] active:translate-y-1 active:shadow-none transition-all">
                            SEND ANOTHER
                        </Button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-purple-500">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[100px]" />

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="max-w-md w-full space-y-8 relative z-10"
            >
                <div className="text-center space-y-2">
                    <h1 className="text-2xl font-black text-white uppercase tracking-tight">Send Shielded Tip</h1>
                    <div className="text-sm font-mono bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full inline-block text-cyan-400">
                        TO: {creatorId.slice(0, 6)}...{creatorId.slice(-6)}
                    </div>
                </div>

                <div className="bg-zinc-900/50 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-2xl space-y-8">

                    <div className="space-y-4">
                        <Label className="text-zinc-400 uppercase font-bold tracking-wider text-xs">Amount (SOL)</Label>
                        <div className="relative">
                            <Input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.0"
                                className="bg-black/50 border-zinc-800 text-4xl font-black text-white h-20 pl-8 focus-visible:ring-cyan-400"
                            />
                            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-600 font-bold">SOL</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <Label className="flex justify-between text-zinc-400 uppercase font-bold tracking-wider text-xs">
                            <span>Private Message</span>
                            <span className="text-purple-400 flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3" /> ARCIUM SECURE
                            </span>
                        </Label>
                        <Textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Your secret message..."
                            className="bg-black/50 border-zinc-800 resize-none min-h-[120px] text-lg rounded-xl focus-visible:ring-purple-500"
                        />
                    </div>

                    {/* Progress Steps */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className={`p-3 rounded-lg border text-xs font-mono transition-colors ${status === 'checking' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-200' : 'bg-black border-zinc-800 text-zinc-600'}`}>
                            1. COMPLIANCE (RANGE)
                        </div>
                        <div className={`p-3 rounded-lg border text-xs font-mono transition-colors ${status === 'encrypting' ? 'bg-purple-500/20 border-purple-500 text-purple-200' : 'bg-black border-zinc-800 text-zinc-600'}`}>
                            2. ENCRYPTION (ARCIUM)
                        </div>
                        <div className={`col-span-2 p-3 rounded-lg border text-xs font-mono transition-colors ${status === 'shielding' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-200' : 'bg-black border-zinc-800 text-zinc-600'}`}>
                            3. ANONYMITY SET (PRIVACY CASH)
                        </div>
                    </div>

                    {publicKey ? (
                        <Button
                            onClick={handlePay}
                            disabled={isLoading || !amount}
                            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-black h-16 text-xl rounded-xl transition-all shadow-[0_0_20px_-5px_rgba(34,211,238,0.5)] disabled:opacity-50 disabled:shadow-none"
                        >
                            {isLoading ? (
                                <span className="flex items-center gap-3">
                                    <Loader2 className="animate-spin w-6 h-6" />
                                    PROCESSING...
                                </span>
                            ) : "SHIELD & SEND"}
                        </Button>
                    ) : (
                        <div className="w-full flex justify-center">
                            <WalletMultiButton className="!bg-white !text-black !font-bold !h-14 !rounded-xl hover:!scale-105 transition-transform" />
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
