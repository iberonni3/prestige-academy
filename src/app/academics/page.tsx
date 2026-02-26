"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, Brain, Target, Heart, ArrowRight } from "lucide-react";

export default function Academics() {
    const levels = [
        {
            title: "PRE-ACADEMY",
            age: "Ages 3-5",
            desc: "Laying the foundations of aristocratic curiosity and disciplined social integration.",
            curriculum: ["Elite Literacy", "Numeracy Mastery", "Diplomatic Skills", "Fine Arts"]
        },
        {
            title: "LOWER PRIMARY",
            age: "Grades 1-3",
            desc: "Transitioning to cognitive precision with a focus on ethical leadership and academic rigor.",
            curriculum: ["Rhetoric & Logic", "Advanced Mathematics", "Natural Philosophy", "Ethics"]
        },
        {
            title: "UPPER PRIMARY",
            age: "Grades 4-6",
            desc: "Developing independent thinkers prepared for world-class secondary institutions.",
            curriculum: ["Critical Discourse", "Scientific Method", "Global Politics", "Classical Arts"]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 30 },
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
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="inline-flex items-center gap-4 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-[0.4em] text-white/60 mb-8"
                    >
                        Philosophical Excellence
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-8xl font-black mb-8"
                    >
                        ACADEMIC <br />
                        <span className="champagne-gradient italic">PATHWAYS.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        A pedagogical environment where intellectual mastery is interwoven with the formation of character and aristocratic grace.
                    </motion.p>
                </header>

                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="grid lg:grid-cols-3 gap-1px bg-white/5 border border-white/5 mb-40"
                >
                    {levels.map((level, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.03)" }}
                            className="bg-[#0F1115] p-16 space-y-10 group transition-all duration-500"
                        >
                            <div className="space-y-4">
                                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F7E7CE]/60 group-hover:text-[#F7E7CE] transition-colors">{level.age}</span>
                                <h3 className="text-4xl font-regal text-white">{level.title}</h3>
                            </div>
                            <p className="text-white/40 leading-relaxed font-light h-24">{level.desc}</p>

                            <div className="pt-10 border-t border-white/5 space-y-6">
                                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">Coutures Curriculum</p>
                                <div className="grid grid-cols-2 gap-4">
                                    {level.curriculum.map((item, i) => (
                                        <div key={i} className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/60">
                                            <span className="h-1 w-1 bg-[#F7E7CE] rounded-full" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.section>

                {/* Cinematic Philosophy Component */}
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative rounded-[60px] glass-sculpture p-12 lg:p-24 overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1A1D23] to-[#0F1115] -z-10" />
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F7E7CE]/[0.02] blur-[150px]" />

                    <div className="grid lg:grid-cols-2 gap-24 items-center relative z-10">
                        <div className="space-y-10">
                            <motion.h2
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, duration: 1 }}
                                className="text-5xl font-regal font-black leading-tight"
                            >
                                WE DO NOT <br />JUST TEACH. <br /><span className="italic champagne-gradient">WE SHAPE SOULS.</span>
                            </motion.h2>
                            <p className="text-white/40 text-lg leading-relaxed font-light">
                                Our pedagogical approach is defined by the three pillars of Aristocratic Discipline: Precise Cognition, Emotional Fortitude, and Diplomatic Grace.
                            </p>

                            <div className="space-y-12">
                                {[
                                    { icon: Brain, title: "PRECISE COGNITION", desc: "Moving beyond understanding to absolute conceptual command." },
                                    { icon: Target, title: "ARISTOCRATIC RIGOR", desc: "Applying standard-of-excellence metrics to every creative output." }
                                ].map((pill, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 + (i * 0.2) }}
                                        className="flex gap-8 items-start"
                                    >
                                        <div className="h-14 w-14 glass-sculpture rounded-2xl flex items-center justify-center shrink-0 text-[#F7E7CE]">
                                            <pill.icon size={28} />
                                        </div>
                                        <div>
                                            <h4 className="font-regal text-xl text-white mb-2 uppercase tracking-widest">{pill.title}</h4>
                                            <p className="text-sm text-white/30 font-light leading-relaxed">{pill.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="aspect-square glass-sculpture rounded-[60px] flex items-center justify-center border-white/10 group overflow-hidden"
                        >
                            <div className="text-center p-16 space-y-8 relative">
                                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none">
                                    <BookOpen size={400} />
                                </div>
                                <BookOpen size={80} className="mx-auto text-[#F7E7CE] mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700" />
                                <h3 className="text-3xl font-regal font-bold uppercase tracking-widest">Global Mentorship</h3>
                                <p className="text-white/40 font-light leading-relaxed">Our faculty are not merely teachers but architects of character, each possessing over a decade of elite pedagogical experience.</p>
                                <div className="pt-10 flex justify-center gap-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <motion.div
                                            key={i}
                                            animate={{ scale: [1, 1.5, 1] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                                            className="h-1.5 w-1.5 rounded-full bg-[#F7E7CE]/40"
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
