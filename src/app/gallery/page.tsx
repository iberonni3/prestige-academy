"use client";

import { motion } from "framer-motion";
import { Camera, Maximize2 } from "lucide-react";

export default function Gallery() {
    const categories = ["COLLECTIVE", "ACADEMIC", "LEGACY", "SOVEREIGN", "FOUNDATION"];

    const items = [
        { title: "THE ARCHIVE", cat: "LEGACY", size: "h-[500px]" },
        { title: "PRECISION LAB", cat: "ACADEMIC", size: "h-[400px]" },
        { title: "THE GRAND ATHLETIQUE", cat: "SOVEREIGN", size: "h-[650px]" },
        { title: "SOUL ORATION", cat: "ACADEMIC", size: "h-[450px]" },
        { title: "MORNING REFLECTION", cat: "FOUNDATION", size: "h-[600px]" },
        { title: "THE DIPLOMATIC SUITE", cat: "FOUNDATION", size: "h-[400px]" },
        { title: "ARTISTIC DISCOURSE", cat: "SOVEREIGN", size: "h-[550px]" },
        { title: "THE MASTERS CIRCLE", cat: "ACADEMIC", size: "h-[480px]" },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 30 },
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
                <header className="mb-32 text-center relative overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="flex items-center justify-center gap-4 text-[#F7E7CE] font-bold tracking-[0.5em] uppercase text-[10px] mb-8"
                    >
                        <Camera size={14} />
                        THE VISUAL MANIFESTO
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-9xl font-black mb-12"
                    >
                        LEGACY <br />
                        <span className="champagne-gradient italic">GALLERY.</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        {categories.map((cat, i) => (
                            <motion.button
                                key={cat}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`px-10 py-3 rounded-full border border-white/5 text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:border-[#F7E7CE] ${i === 0 ? 'bg-[#F7E7CE] text-[#0F1115] border-transparent' : 'glass-sculpture text-white/30'}`}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </motion.div>
                </header>

                {/* Cinematic Masonry Overhaul */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="columns-1 md:columns-2 lg:columns-3 gap-1px space-y-1"
                >
                    {items.map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ scale: 0.98 }}
                            className={`relative group overflow-hidden bg-[#1A1D23] ${item.size} cursor-pointer`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-transparent to-transparent opacity-80 z-10" />

                            {/* Ultra-Luxury Overlay */}
                            <div className="absolute inset-0 z-20 p-12 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-all duration-700 ease-[0.16, 1, 0.3, 1]">
                                <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                    <div className="space-y-2">
                                        <span className="text-[9px] font-black uppercase tracking-[0.5em] text-[#F7E7CE] block mb-2">{item.cat}</span>
                                        <h3 className="text-3xl font-regal font-black text-white">{item.title}</h3>
                                    </div>
                                    <div className="h-16 w-16 rounded-full glass-sculpture flex items-center justify-center text-[#F7E7CE] border-white/20">
                                        <Maximize2 size={24} />
                                    </div>
                                </div>
                            </div>

                            {/* Background Mock with Scale Effect */}
                            <div className="absolute inset-0 -z-10 group-hover:scale-125 transition-transform duration-1000 ease-[0.16, 1, 0.3, 1]">
                                <div className="w-full h-full bg-[#1A1D23]" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] font-regal font-black text-9xl text-white rotate-[-15deg] select-none">
                                    PRESTIGIO
                                </div>
                            </div>

                            {/* Corner Accent */}
                            <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-[#F7E7CE]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        </motion.div>
                    ))}
                </motion.section>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-40 text-center"
                >
                    <button className="relative px-20 py-8 bg-transparent text-[#F7E7CE] border border-[#F7E7CE]/20 font-black uppercase tracking-[0.5em] text-[10px] overflow-hidden group hover:border-[#F7E7CE] transition-all">
                        <span className="relative z-10">LOAD MORE LEGACY</span>
                        <div className="absolute inset-0 bg-[#F7E7CE] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        <span className="absolute inset-0 flex items-center justify-center text-[#0F1115] translate-y-full group-hover:translate-y-0 transition-transform duration-500 font-black z-20">LOAD MORE LEGACY</span>
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
