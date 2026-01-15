"use client";

import { useState, useRef } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Button } from "@/components/ui/button";
import { Copy, Shield, Lock, Eye, Zap, ArrowRight, Ghost, Coins, MessageSquare, Fingerprint, Globe } from "lucide-react";
import { toast } from "sonner";
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Marquee } from "@/components/ui/marquee";
import { Blob } from "@/components/ui/blob";
import { Sticker } from "@/components/ui/sticker";

export default function Home() {
  const { publicKey } = useWallet();
  const [generatedLink, setGeneratedLink] = useState("");

  // Scroll Hooks
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const generateLink = () => {
    if (!publicKey) return;
    const link = `${window.location.origin}/pay/${publicKey.toBase58()}`;
    setGeneratedLink(link);
    toast.success("Ghost Link Generated!");
  };

  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    toast("Phantom Link copied to clipboard");
  };

  return (
    <main className="min-h-screen bg-[#F3F4F6] dark:bg-[#0a0a0a] overflow-x-hidden selection:bg-cyan-500 selection:text-black">

      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 origin-left z-50" style={{ scaleX }} />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">

        {/* Dynamic Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <Blob color="bg-blue-500" className="top-[-10%] left-[-10%] w-[80vw] h-[80vw] blur-[100px] opacity-20" />
          <Blob color="bg-cyan-400" className="bottom-[-20%] right-[-20%] w-[60vw] h-[60vw] blur-[120px] opacity-20 animation-delay-2000" />
        </div>

        {/* Floating Stickers */}
        <Sticker className="top-32 left-[10%] rotate-12" speed={1.5}>
          <div className="bg-yellow-400 p-6 rounded-[2rem] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-[-6deg]">
            <Coins className="w-12 h-12 text-black" />
          </div>
        </Sticker>
        <Sticker className="bottom-40 right-[15%] -rotate-6" speed={2}>
          <div className="bg-purple-500 p-6 rounded-[2rem] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-[10deg]">
            <Lock className="w-12 h-12 text-white" />
          </div>
        </Sticker>
        <Sticker className="top-1/3 right-[5%] rotate-12" speed={0.8}>
          <div className="bg-emerald-400 p-4 rounded-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <Eye className="w-8 h-8 text-black" />
          </div>
        </Sticker>

        {/* Navbar */}
        <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-40 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            <Ghost className="w-6 h-6 text-cyan-400" />
            <span className="font-bold tracking-tight dark:text-white">GHOSTPAY</span>
          </div>
          <WalletMultiButton className="!bg-black !text-white hover:!bg-black/80 !border-none !rounded-full !px-6 !font-bold !py-3 shadow-lg transition-transform hover:scale-105" />
        </nav>

        {/* Hero Content */}
        <div className="z-10 text-center space-y-8 max-w-6xl px-4 relative">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative inline-block"
          >
            <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter text-black dark:text-white mix-blend-overlay opacity-50 absolute top-4 left-4 select-none blur-sm">
              UNTRACEABLE
            </h1>
            <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-black to-black/50 dark:from-white dark:to-white/50 relative z-10">
              UNTRACEABLE
            </h1>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold tracking-tight dark:text-white"
          >
            Your Money. <span className="underline decoration-cyan-400 decoration-wavy decoration-4 underline-offset-8">Invisible.</span>
          </motion.h2>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-8"
          >
            {!publicKey ? (
              <div className="bg-white/80 dark:bg-black/50 border-2 border-dashed border-cyan-400/50 p-6 rounded-[2rem] backdrop-blur-md inline-block max-w-sm">
                <p className="text-lg font-mono mb-4 dark:text-gray-300">Connect wallet to generate your Ghost Link.</p>
                <ArrowRight className="mx-auto text-cyan-400 w-8 h-8 animate-pulse" />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-6">
                <Button
                  onClick={generateLink}
                  className="bg-cyan-400 hover:bg-cyan-300 text-black text-xl px-10 py-8 rounded-full font-black border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:scale-95"
                >
                  GET GHOST LINK
                </Button>

                {generatedLink && (
                  <motion.div
                    initial={{ scale: 0, rotate: -5 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="bg-black text-white p-4 rounded-xl flex items-center gap-4 max-w-lg mx-auto shadow-2xl border border-white/20"
                  >
                    <p className="truncate font-mono text-cyan-400 flex-1 px-2">{generatedLink}</p>
                    <Button size="icon" onClick={copyLink} className="bg-white/10 hover:bg-white/20 text-white rounded-lg">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* --- MARQUEE --- */}
      <div className="bg-[#CEFF1A] text-black py-6 transform -rotate-1 scale-105 border-y-8 border-black z-20 relative">
        <Marquee text="PRIVACY IS A HUMAN RIGHT • DECENTRALIZED PAYMENTS • ZK PROOFS" className="font-black text-5xl" />
      </div>

      {/* --- MISSION / ABOUT SECTION --- */}
      <section className="py-32 bg-white dark:bg-zinc-950 text-center px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto space-y-12"
        >
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Mission</span>
          </h2>
          <p className="text-2xl md:text-4xl font-bold leading-tight text-gray-800 dark:text-gray-200">
            "We believe financial privacy is not a crime. It's a necessity.
            <br /><br />
            <span className="text-cyan-500">GhostPay</span> restores the balance of power, giving creators the freedom to transact without being tracked."
          </p>
        </motion.div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section className="py-20 bg-zinc-950 text-white px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { step: "01", title: "Connect", desc: "Link your Solana wallet. No sign-ups. No data collection." },
            { step: "02", title: "Shield", desc: "Deposit SOL into our privacy pool. Your trail ends here." },
            { step: "03", title: "Transact", desc: "Pay creators or fans anonymously. Encrypted & Secure." }
          ].map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              key={i}
              className="border-t border-cyan-500/30 pt-8 group cursor-pointer hover:bg-white/5 transition-colors p-6 rounded-xl"
            >
              <h3 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/20 mb-4 opacity-50 group-hover:opacity-100 transition-opacity">{item.step}</h3>
              <h4 className="text-3xl font-bold mb-2 text-cyan-400">{item.title}</h4>
              <p className="text-gray-400 text-lg">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- INFO SECTION (Alternating) --- */}
      <section className="py-32 px-4 max-w-7xl mx-auto space-y-32">

        {/* Block 1: Privacy Cash */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-neutral-900 rounded-[3rem] p-12 border-4 border-black shadow-[12px_12px_0px_0px_rgba(34,211,238,1)] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity bg-cyan-400 rounded-bl-[3rem] border-b-4 border-l-4 border-black">
              <Shield className="w-16 h-16 text-black" />
            </div>
            <h3 className="text-5xl font-black mb-6 uppercase">Shielded Pools</h3>
            <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-mono">
              Break the link. We use <span className="text-cyan-600 dark:text-cyan-400 font-bold bg-cyan-100 dark:bg-cyan-900/30 px-1 rounded">Privacy Cash</span> to mix your funds in a ZK-pool. Deposits and withdrawals are mathematically unlinkable.
            </p>

            <div className="mt-8 flex gap-2">
              <div className="w-4 h-4 bg-black rounded-full" />
              <div className="w-4 h-4 bg-black rounded-full" />
              <div className="w-4 h-4 bg-black rounded-full" />
            </div>
          </motion.div>

          <div className="relative h-[400px] bg-[url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center rounded-[3rem] border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] grayscale hover:grayscale-0 transition-all duration-500 hover:rotate-2">
            <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay hover:bg-transparent transition-colors" />
          </div>
        </div>

        {/* Block 2: Arcium */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative h-[400px] bg-neutral-900 rounded-[3rem] border-4 border-black shadow-[-12px_12px_0px_0px_#A855F7] overflow-hidden flex items-center justify-center group">
            <div className="text-center">
              <MessageSquare className="w-32 h-32 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
              <div className="font-mono text-purple-200">Encypted State Verified</div>
            </div>
          </div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-6"
          >
            <h3 className="text-6xl font-black uppercase text-purple-500 leading-[0.9]">Secret <br /> Messages</h3>
            <p className="text-2xl font-bold dark:text-white">
              Messages are encrypted using Multi-Party Computation <span className="text-purple-500">(MPC)</span> via Arcium.
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400">
              Only the creator can decrypt the content, and only after a valid payment proof is verified on-chain.
            </p>
            <Button variant="outline" className="rounded-full border-2 border-black dark:border-white text-lg px-8 py-6 hover:bg-purple-500 hover:text-white transition-colors">
              Read Arcium Docs
            </Button>
          </motion.div>
        </div>

      </section>

      {/* --- APP PREVIEW SECTION (Tilted) --- */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800 to-black z-0" />

        <div className="max-w-6xl mx-auto relative z-10 text-center mb-20">
          <h2 className="text-7xl font-black mb-6">THE INTERFACE</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">Simple for fans. Powerful for creators. Compliance built-in.</p>
        </div>

        <div className="flex justify-center perspective-1000 px-4">
          <motion.div
            style={{ rotateX: 10, rotateY: 0, rotateZ: -2 }}
            whileHover={{ rotateX: 0, rotateZ: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="w-full max-w-4xl bg-neutral-900 rounded-3xl border-8 border-neutral-800 shadow-2xl overflow-hidden aspect-video flex relative"
          >
            {/* Mock UI Header */}
            <div className="absolute top-0 left-0 w-full h-12 bg-neutral-800 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="ml-4 flex-1 bg-black/50 h-6 rounded-full" />
            </div>

            {/* Mock UI Body */}
            <div className="mt-12 w-full p-8 flex gap-8">
              <div className="w-1/3 bg-black/50 rounded-2xl h-full animate-pulse" />
              <div className="w-2/3 space-y-4">
                <div className="h-32 bg-cyan-500/20 rounded-2xl border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-mono">
                  SHIELDED TRANSACTION PENDING
                </div>
                <div className="h-12 bg-neutral-800 rounded-xl w-full" />
                <div className="h-12 bg-neutral-800 rounded-xl w-3/4" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- BENTO GRID DETAILS --- */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Box 1: Range */}
          <div className="md:col-span-2 bg-[#FF6B6B] rounded-[2rem] p-10 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between hover:translate-y-[-4px] transition-transform">
            <div>
              <h4 className="text-4xl font-black text-white mb-2">COMPLIANCE FIRST</h4>
              <p className="font-bold text-black/80 text-xl">Powered by Range Security API</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-black/20 p-4 rounded-xl backdrop-blur-sm flex items-center gap-3">
                <Fingerprint className="w-8 h-8 text-white" />
                <span className="font-mono text-white font-bold">OFAC SCREENING</span>
              </div>
              <div className="bg-black/20 p-4 rounded-xl backdrop-blur-sm flex items-center gap-3">
                <Globe className="w-8 h-8 text-white" />
                <span className="font-mono text-white font-bold">RISK SCORING</span>
              </div>
            </div>
          </div>

          {/* Box 2: Solana */}
          <div className="bg-black text-white rounded-[2rem] p-10 flex flex-col justify-center items-center text-center border-4 border-white/20">
            <Zap className="w-20 h-20 text-yellow-400 mb-6" />
            <h4 className="text-3xl font-bold">Blazing Fast</h4>
            <p className="text-gray-400 mt-2">Built on Solana for sub-second finality.</p>
          </div>

          {/* Box 3: Open Source */}
          <div className="bg-cyan-400 rounded-[2rem] p-10 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between group overflow-hidden relative">
            <h4 className="text-4xl font-black text-black z-10">OPEN SOURCE</h4>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white rounded-full mix-blend-overlay group-hover:scale-150 transition-transform duration-500" />
            <ArrowRight className="w-12 h-12 text-black self-end z-10 transform group-hover:-rotate-45 transition-transform" />
          </div>

          {/* Box 4: Community */}
          <div className="md:col-span-2 bg-white text-black rounded-[2rem] p-10 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
            <div>
              <h4 className="text-5xl font-black mb-2">JOIN THE GHOSTS</h4>
              <p className="text-xl text-gray-600">Secure your financial future today.</p>
            </div>
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 border-4 border-white" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black text-white py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <Ghost className="w-8 h-8 text-cyan-400" />
              <span className="text-2xl font-bold">GHOSTPAY</span>
            </div>
            <p className="text-gray-400 max-w-sm text-lg">
              Built for the Solana Privacy Hackathon 2026.
              Demonstrating the power of Shielded Pools and Confidential Computing.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-cyan-400 hover:text-black transition-colors cursor-pointer">
                <Globe className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-cyan-400 hover:text-black transition-colors cursor-pointer">
                <Zap className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-6 text-cyan-400">TECHNOLOGY</h5>
            <ul className="space-y-4 text-gray-400">
              <li className="hover:text-white cursor-pointer">Privacy Cash SDK</li>
              <li className="hover:text-white cursor-pointer">Arcium MPC</li>
              <li className="hover:text-white cursor-pointer">Range Security</li>
              <li className="hover:text-white cursor-pointer">Solana Web3.js</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-6 text-purple-400">LEGAL</h5>
            <ul className="space-y-4 text-gray-400">
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Risk Disclosure</li>
            </ul>
          </div>
        </div>
        <div className="mt-20 text-center text-gray-600 font-mono border-t border-white/5 pt-8">
          © 2026 GHOSTPAY INC. • KEEP IT SECRET, KEEP IT SAFE.
        </div>
      </footer>
    </main>
  );
}
