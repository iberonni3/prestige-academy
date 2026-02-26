"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Background() {
    const [sparks, setSparks] = useState<{ id: number; x: number; y: number; size: number; duration: number; delay: number; opacity: number }[]>([]);

    useEffect(() => {
        // Generate sparks on mount to avoid hydration mismatch
        const newSparks = Array.from({ length: 80 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // percentage
            y: Math.random() * 100, // percentage
            size: Math.random() * 2 + 1, // 1px to 3px
            duration: Math.random() * 20 + 20, // 20s to 40s
            delay: Math.random() * -40, // Random start positions
            opacity: Math.random() * 0.4 + 0.1,
        }));
        setSparks(newSparks);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#020202]">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.02)_0%,transparent_70%)]" />

            {/* Floating Sparks of Knowledge */}
            {sparks.map((spark) => (
                <motion.div
                    key={spark.id}
                    initial={{
                        opacity: 0,
                        x: `${spark.x}vw`,
                        y: "110vh"
                    }}
                    animate={{
                        opacity: [0, spark.opacity, spark.opacity, 0],
                        y: "-10vh",
                        x: [`${spark.x}vw`, `${spark.x + (Math.random() * 10 - 5)}vw`]
                    }}
                    transition={{
                        duration: spark.duration,
                        repeat: Infinity,
                        delay: spark.delay,
                        ease: "linear",
                    }}
                    className="absolute rounded-full"
                    style={{
                        width: spark.size,
                        height: spark.size,
                        backgroundColor: spark.id % 2 === 0 ? "#F7E7CE" : "#E5E4E2",
                        boxShadow: `0 0 ${spark.size * 2}px ${spark.id % 2 === 0 ? "#F7E7CE66" : "#E5E4E266"}`,
                    }}
                />
            ))}

            {/* Subtle Grain/Noise Overlay */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
