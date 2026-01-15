"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export const Sticker = ({
    children,
    className,
    speed = 1,
    rotation = 0
}: {
    children: React.ReactNode,
    className?: string,
    speed?: number,
    rotation?: number
}) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

    const y = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);
    const rotate = useTransform(scrollYProgress, [0, 1], [rotation, rotation + 20]);

    return (
        <motion.div
            ref={ref}
            style={{ y, rotate }}
            className={`absolute z-20 ${className}`}
        >
            <div className="drop-shadow-2xl hover:scale-110 transition-transform duration-300">
                {children}
            </div>
        </motion.div>
    );
};
