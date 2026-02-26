"use client";

import { motion } from "framer-motion";
import { Music, Award, Trophy, Rocket, Users, Heart } from "lucide-react";

export default function CoCurricular() {
    const programs = [
        { title: "Equestrian & Elite Sports", cat: "Athletics", icon: Trophy, desc: "Building physical discipline and coordination through elite sporting traditions." },
        { title: "Philharmonic & Arts", cat: "Arts", icon: Music, desc: "Nurturing the creative spirit through world-class musical and visual arts training." },
        { title: "STEM & Future Tech", cat: "Innovation", icon: Rocket, desc: "Hands-on exploration of robotics, coding, and future-forward problem solving." },
        { title: "Diplomacy & Debate", cat: "Leadership", icon: Award, desc: "A center for oratory excellence and global political understanding." },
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
                <header className="mb-24 text-center relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center justify-center gap-4 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-[0.5em] text-[#F7E7CE] mb-8"
                    >
                        Beyond the Classroom
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-8xl font-black mb-8"
                    >
                        THE CO-CURRICULAR <span className="champagne-gradient italic">ELITE.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Talent is identified, potential is nurtured, and excellence is realized through our diverse range of elite co-curricular pathways.
                    </motion.p>
                </header>

                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="grid lg:grid-cols-2 gap-1px bg-white/5 border border-white/5 mb-32"
                >
                    {programs.map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.02)" }}
                            className="bg-[#0F1115] p-16 space-y-8 group transition-all duration-500"
                        >
                            <div className="flex justify-between items-start">
                                <motion.div
                                    whileHover={{ scale: 1.2, rotate: 15 }}
                                    className="h-16 w-16 glass-sculpture rounded-full flex items-center justify-center text-[#F7E7CE]"
                                >
                                    <item.icon size={24} />
                                </motion.div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F7E7CE]/40 group-hover:text-[#F7E7CE] transition-colors">{item.cat}</span>
                            </div>
                            <h3 className="text-3xl font-regal text-white">{item.title}</h3>
                            <p className="text-white/40 leading-relaxed font-light">{item.desc}</p>
                            <button className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-[#F7E7CE] transition-all">
                                View Curriculum
                                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </motion.div>
                    ))}
                </motion.section>

                {/* Holistic Success */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    className="grid lg:grid-cols-2 gap-20 items-center bg-[#1A1D23] rounded-[60px] p-12 lg:p-24 border border-white/10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F7E7CE]/[0.02] blur-[120px]" />
                    <div className="space-y-8 relative z-10">
                        <h2 className="text-4xl font-regal font-black leading-tight">THE HOLISTIC <br />FOUNDATION.</h2>
                        <p className="text-white/40 text-lg leading-relaxed font-light">
                            We believe true excellence requires a balance of physical health, emotional intelligence, and social responsibility. Our integrated programs ensure students develop into well-rounded leaders.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            {[
                                { icon: Users, label: "Community Service" },
                                { icon: Heart, label: "Wellness Hub" },
                                { icon: Award, label: "President's Medal" }
                            ].map((pill, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.1, backgroundColor: "rgba(247,231,206,0.1)" }}
                                    className="flex items-center gap-2 px-6 py-2 rounded-full glass-sculpture border-white/5 text-[10px] font-black uppercase tracking-widest cursor-default"
                                >
                                    <pill.icon size={12} className="text-[#F7E7CE]" />
                                    {pill.label}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="relative aspect-video glass-sculpture rounded-[40px] border-white/10 flex items-center justify-center bg-[#0F1115] group"
                    >
                        <div className="text-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                                className="text-4xl font-regal font-black champagne-gradient mb-2"
                            >
                                40+
                            </motion.div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Elite Clubs & Programs</div>
                        </div>
                        <div className="absolute inset-0 bg-[#F7E7CE]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

// Reuse ArrowRight icon from lucide-react in child scope
const ArrowRight = ({ size, className }: { size: number, className?: string }) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
        </svg>
    );
};
