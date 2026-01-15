"use client";

import { motion } from "framer-motion";

export const Blob = ({ color = "bg-purple-500", className }: { color?: string, className?: string }) => {
    return (
        <motion.div
            className={`absolute rounded-full opacity-60 mix-blend-multiply filter blur-[80px] ${color} ${className}`}
            animate={{
                scale: [1, 1.3, 0.9, 1],
                rotate: [0, 90, 180, 0],
                x: [0, 100, -100, 0],
                y: [0, -100, 100, 0],
                borderRadius: ["50%", "30% 70% 70% 30% / 30% 30% 70% 70%", "50%", "50%"]
            }}
            transition={{
                duration: 15,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut"
            }}
        >
            {/* Inner highlight for 3D feel */}
            <div className="w-full h-full bg-white/30 rounded-full blur-2xl" />
        </motion.div>
    );
};
