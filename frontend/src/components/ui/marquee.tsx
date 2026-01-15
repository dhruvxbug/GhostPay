"use client";

import { motion } from "framer-motion";

export const Marquee = ({ text, className }: { text: string, className?: string }) => {
    return (
        <div className={`overflow-hidden whitespace-nowrap flex ${className}`}>
            <motion.div
                className="flex gap-4"
                animate={{ x: [0, -1000] }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 20,
                }}
            >
                {[...Array(10)].map((_, i) => (
                    <h1 key={i} className="text-8xl font-black uppercase tracking-tighter opacity-80 shrink-0">
                        {text} •
                    </h1>
                ))}
            </motion.div>
        </div>
    );
};
