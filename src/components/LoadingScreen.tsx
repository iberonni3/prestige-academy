"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { GraduationCap, BookOpen, PenTool } from "lucide-react";

export default function LoadingScreen() {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setIsVisible(false), 800);
                    return 100;
                }
                const diff = Math.random() * 8; // Slower increments
                return Math.min(prev + diff, 100);
            });
        }, 200); // Slower interval

        return () => clearInterval(timer);
    }, []);

    const iconVariants = {
        initial: { opacity: 0, scale: 0.5, y: 20 },
        animate: (i: number) => ({
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                delay: i * 0.2,
                duration: 1.2, // Slower icon breathing
                ease: [0.16, 1, 0.3, 1] as const,
                repeat: Infinity,
                repeatType: "reverse" as const,
                repeatDelay: 0.5
            }
        })
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        y: -100, // Move up to harmonize with homepage content moving up
                        transition: {
                            duration: 1.5,
                            ease: [0.16, 1, 0.3, 1] as const
                        }
                    }}
                    className="fixed inset-0 z-[100] bg-[#020202] flex flex-col items-center justify-center overflow-hidden"
                >
                    {/* Background Ambient Glow */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#F7E7CE]/[0.03] blur-[150px] rounded-full" />
                    </div>

                    <div className="relative z-10 flex flex-col items-center gap-12">
                        {/* Animated Icons */}
                        <div className="flex gap-8 items-center justify-center">
                            {[GraduationCap, BookOpen, PenTool].map((Icon, i) => (
                                <motion.div
                                    key={i}
                                    custom={i}
                                    variants={iconVariants}
                                    initial="initial"
                                    animate="animate"
                                    className="text-[#F7E7CE] opacity-80"
                                >
                                    <Icon size={48} strokeWidth={1} />
                                </motion.div>
                            ))}
                        </div>

                        {/* Text Detail */}
                        <div className="text-center space-y-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="text-[10px] font-bold uppercase tracking-[0.8em] text-[#F7E7CE]/60"
                            >
                                Establishing Excellence
                            </motion.div>

                            {/* Counter */}
                            <motion.div
                                className="font-regal text-5xl font-black text-white tabular-nums"
                            >
                                {Math.round(progress)}%
                            </motion.div>
                        </div>

                        {/* Progress Bar Container */}
                        <div className="w-64 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ ease: "linear" }}
                                className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-[#F7E7CE] to-transparent bg-[length:50%_100%] bg-no-repeat"
                                style={{ width: `${progress}%`, backgroundColor: '#F7E7CE' }}
                            />
                        </div>

                        {/* Branding */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.4 }}
                            transition={{ delay: 0.8 }}
                            className="mt-12 text-[9px] font-bold uppercase tracking-[0.5em] text-white"
                        >
                            THE PRESTIGE ACADEMY
                        </motion.div>
                    </div>

                    {/* Corner Borders */}
                    <div className="absolute top-12 left-12 w-12 h-12 border-t border-l border-white/10" />
                    <div className="absolute top-12 right-12 w-12 h-12 border-t border-r border-white/10" />
                    <div className="absolute bottom-12 left-12 w-12 h-12 border-b border-l border-white/10" />
                    <div className="absolute bottom-12 right-12 w-12 h-12 border-b border-r border-white/10" />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
