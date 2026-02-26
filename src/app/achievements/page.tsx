"use client";

import { motion } from "framer-motion";
import { Trophy, Star, TrendingUp, Award, Zap, CheckCircle2 } from "lucide-react";

export default function Achievements() {
    const highlights = [
        { label: "ACADEMY RANK", value: "GLOBAL TOP 1%", icon: Trophy },
        { label: "STEM INNOVATION", value: "CRYSTAL MEDAL", icon: Zap },
        { label: "ORATORY ELITE", value: "ORATION SHIELD", icon: Award },
        { label: "GROWTH METRIC", value: "PRECISION PLUS+", icon: TrendingUp },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
        }
    };

    return (
        <div className="pt-48 pb-32 bg-transparent">
            <div className="container mx-auto px-6 max-w-5xl">
                <header className="mb-32 text-center relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="inline-flex items-center gap-4 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[#F7E7CE] text-[10px] font-bold tracking-[0.4em] uppercase mb-8"
                    >
                        The Hall of Sovereignty
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2 }}
                        className="text-6xl md:text-9xl font-black mb-8"
                    >
                        THE PERFORMANCE <br />
                        <span className="champagne-gradient italic">WALL.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-xl text-white/50 max-w-3xl mx-auto font-light leading-relaxed"
                    >
                        Excellence is not achieved by chance, but through the obsessive pursuit of perfection in every intellectual and character-based endeavor.
                    </motion.p>
                </header>

                {/* Highlight Grid Overhaul */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-4 gap-1px bg-white/5 border border-white/5 mb-40"
                >
                    {highlights.map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ backgroundColor: "rgba(247,231,206,0.05)" }}
                            className="bg-[#0F1115] p-20 text-center space-y-8 group transition-colors"
                        >
                            <motion.div
                                whileHover={{ scale: 1.2, rotate: 360 }}
                                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                                className="h-20 w-20 glass-sculpture rounded-full flex items-center justify-center text-[#F7E7CE] mx-auto group-hover:shadow-[0_0_20px_rgba(247,231,206,0.1)] transition-transform"
                            >
                                <item.icon size={32} />
                            </motion.div>
                            <div className="space-y-4">
                                <h4 className="text-[10px] uppercase tracking-[0.5em] text-white/30 font-black">{item.label}</h4>
                                <p className="text-2xl font-regal font-black text-white">{item.value}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.section>

                {/* Cinematic Matrix Wall */}
                <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-24 items-start mb-40">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="space-y-16"
                    >
                        <h2 className="text-5xl font-regal font-black uppercase">ANNUAL <br /><span className="italic champagne-gradient">METRICS.</span></h2>
                        <div className="space-y-12">
                            {[
                                { label: "RHETORIC MASTERY (ELITE TIER)", value: 98 },
                                { label: "PRECISION CALCULUS RATING", value: 94 },
                                { label: "ARISTOCRATIC CONDUCT SCORE", value: 100 },
                            ].map((metric, i) => (
                                <div key={i} className="space-y-6">
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.3em] text-white/60">
                                        <span>{metric.label}</span>
                                        <span className="text-[#F7E7CE]">{metric.value}%</span>
                                    </div>
                                    <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${metric.value}%` }}
                                            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 + (i * 0.2) }}
                                            className="absolute inset-0 bg-gradient-to-r from-[#F7E7CE] to-white"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="glass-sculpture rounded-[60px] p-20 border-white/5 space-y-12 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F7E7CE]/[0.02] blur-[100px]" />
                        <div className="flex items-center gap-6 relative z-10">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                className="h-16 w-16 glass-sculpture rounded-full flex items-center justify-center font-regal font-black text-[#F7E7CE]"
                            >
                                L
                            </motion.div>
                            <div className="space-y-1">
                                <h3 className="font-regal text-xl font-black uppercase tracking-widest">Scholar Spotlight</h3>
                                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F7E7CE]/40">Grade 6 Dean's List President</p>
                            </div>
                        </div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-2xl font-regal font-light italic leading-relaxed text-white/80 relative z-10"
                        >
                            "At Prestige, I wasn't just taught to solve problems; I was mentored to lead civilizations. The academic rigor here is unparalleled globally."
                        </motion.p>
                        <div className="flex gap-2 pt-4 relative z-10">
                            {[1, 2, 3, 4, 5].map(i => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.8 + (i * 0.1) }}
                                >
                                    <Star size={14} className="text-[#F7E7CE] fill-[#F7E7CE]" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Global Certifications Overhaul */}
                <motion.section
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-[#1A1D23] rounded-[60px] p-24 border border-white/5"
                >
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-24">
                        <div className="space-y-8">
                            <h2 className="text-4xl font-regal font-black uppercase tracking-widest">Global <br /><span className="italic champagne-gradient">Validated.</span></h2>
                            <p className="text-white/30 max-w-md font-light leading-relaxed">Consistently rated at the pinnacle of primary education by international standards committees.</p>
                        </div>
                        <div className="flex flex-wrap gap-12 justify-center">
                            {[1, 2, 3].map(i => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -10, rotateZ: 2 }}
                                    className="h-40 w-56 glass-sculpture rounded-[30px] flex items-center justify-center p-8 grayscale hover:grayscale-0 transition-all cursor-default"
                                >
                                    <div className="text-center opacity-20 hover:opacity-100 transition-all group">
                                        <CheckCircle2 size={40} className="mx-auto mb-4 text-[#F7E7CE]" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Tier-1 Elite <br />Certification</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
