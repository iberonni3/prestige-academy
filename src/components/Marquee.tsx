"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
    items: string[];
    speed?: number;
}

export function Marquee({ items, speed = 40 }: MarqueeProps) {
    // Triple the items to ensure seamless loop
    const displayItems = [...items, ...items, ...items];

    return (
        <div className="relative flex overflow-hidden py-10 select-none">
            <motion.div
                animate={{
                    x: [0, "-33.33%"],
                }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="flex whitespace-nowrap gap-12"
            >
                {displayItems.map((item, idx) => (
                    <div
                        key={idx}
                        className="flex items-center gap-4"
                    >
                        <span className="text-[11px] font-black uppercase tracking-[0.5em] text-white/40 hover:text-[#F7E7CE] transition-colors cursor-default">
                            {item}
                        </span>
                        <div className="h-1.5 w-1.5 rounded-full bg-[#F7E7CE]/20" />
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
