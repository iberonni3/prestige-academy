"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, FileText, Calendar, MessageSquare, ShieldCheck } from "lucide-react";

export default function Admissions() {
    const steps = [
        { title: "THE PROXIMITY", desc: "A private campus tour led by our academic leadership team." },
        { title: "THE MEASURE", desc: "A precision evaluation of intellectual and emotional baseline." },
        { title: "THE COUNCILLOR", desc: "Strategic dialogue between the family and the head of pedagogy." },
        { title: "THE LEGACY", desc: "Onboarding into the elite fraternity of Prestige alumni." }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 40 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const }
        }
    };

    return (
        <div className="pt-48 pb-32 bg-transparent">
            <div className="container mx-auto px-6 max-w-5xl">
                <header className="mb-40 text-center relative">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-4 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-[0.5em] text-[#F7E7CE] mb-8"
                    >
                        Securing the Bloodline
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-9xl font-black mb-8"
                    >
                        ADMISSIONS <br />
                        <span className="champagne-gradient italic">OFFICE.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        The path to aristocratic excellence is highly selective and intentionally exclusive. We seek students who are destined for global leadership.
                    </motion.p>
                </header>

                {/* Visual High-Luxury Stepper */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="mb-48 relative"
                >
                    <div className="absolute top-[60px] left-0 w-full h-[1px] bg-white/5 hidden lg:block" />
                    <div className="grid md:grid-cols-4 gap-20">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="relative group text-center lg:text-left"
                            >
                                <motion.div
                                    whileHover={{ rotateY: 360, backgroundColor: "rgba(247,231,206,0.1)" }}
                                    transition={{ duration: 1 }}
                                    className="h-[120px] w-[120px] glass-sculpture rounded-full flex items-center justify-center font-regal font-black text-4xl text-[#F7E7CE] mb-10 mx-auto lg:mx-0 group-hover:scale-110 transition-all duration-700 bg-[#0F1115]"
                                >
                                    0{idx + 1}
                                </motion.div>
                                <h4 className="text-2xl font-regal font-black uppercase tracking-widest text-white mb-4">{step.title}</h4>
                                <p className="text-sm text-white/30 font-light leading-relaxed max-w-[200px] mx-auto lg:mx-0">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Fees & Docs Overhaul */}
                <div className="grid lg:grid-cols-2 gap-24 mb-48">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                        className="glass-sculpture rounded-[60px] p-20 space-y-12 border-white/5 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F7E7CE]/[0.02] blur-[100px]" />
                        <h3 className="text-3xl font-regal font-black flex items-center gap-6 relative z-10">
                            <FileText className="text-[#F7E7CE]" size={32} />
                            THE ARTEFACTS
                        </h3>
                        <ul className="space-y-8 relative z-10">
                            {[
                                "Certified Genealogical Birth Rights",
                                "Advanced Pedagogical Standing Report",
                                "Global Health & Immunity Clearance",
                                "Diplomatic Family Identification",
                                "Certification of Previous Legacy"
                            ].map((doc, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    className="flex items-center gap-6 text-white/50 group"
                                >
                                    <div className="h-6 w-6 glass-sculpture rounded-full flex items-center justify-center text-[#F7E7CE]/40 group-hover:text-[#F7E7CE] transition-colors">
                                        <CheckCircle2 size={14} />
                                    </div>
                                    <span className="text-[11px] font-bold uppercase tracking-widest">{doc}</span>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="pt-10 relative z-10">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group w-full bg-white/5 hover:bg-[#F7E7CE] hover:text-[#0F1115] border border-white/10 rounded-2xl px-10 py-6 font-black uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-4 transition-all"
                            >
                                <Download size={18} />
                                ACADEMY PROSPECTUS
                            </motion.button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                        className="space-y-16"
                    >
                        <div className="space-y-8">
                            <h3 className="text-3xl font-regal font-black flex items-center gap-6">
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 5, repeat: Infinity }}
                                    className="h-10 w-10 glass-sculpture flex items-center justify-center rounded-full text-[#F7E7CE]"
                                >
                                    $
                                </motion.div>
                                INVESTMENT
                            </h3>
                            <p className="text-white/40 text-lg font-light leading-relaxed">Building a legacy requires significant investment. Our all-inclusive fees reflect the premium pedagogical environment and elite facilities provided.</p>
                        </div>

                        <div className="space-y-4">
                            {[
                                { label: "Annual Sovereign Enrollment", value: "Consult Admissions" },
                                { label: "Term Pedagogical Tuition", value: "Consult Admissions" }
                            ].map((fee, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="flex justify-between p-8 glass-sculpture rounded-[30px] border-white/5"
                                >
                                    <span className="text-[11px] font-black uppercase tracking-widest text-white/40">{fee.label}</span>
                                    <span className="font-regal text-sm font-black text-[#F7E7CE] uppercase tracking-widest">{fee.value}</span>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-10 bg-[#1A1D23] rounded-[40px] border border-white/5 relative group"
                        >
                            <ShieldCheck className="absolute top-[-20px] right-10 text-[#F7E7CE] h-10 w-10 drop-shadow-[0_0_15px_rgba(247,231,206,0.3)]" />
                            <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#F7E7CE] mb-4">Sovereign Grants</h5>
                            <p className="text-sm text-white/30 font-light leading-relaxed">Extremely limited merit-based sovereign grants are reserved for the top 0.1% of applicants within the Upper Primary tier.</p>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Inquiry Matrix Overhaul */}
                <motion.section
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-gradient-to-br from-[#1A1D23] to-[#0F1115] rounded-[80px] p-12 lg:p-32 border border-white/10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F7E7CE]/[0.03] blur-[150px]" />
                    <div className="grid lg:grid-cols-[1fr_0.8fr] gap-32 items-center relative z-10">
                        <div className="space-y-12">
                            <h2 className="text-5xl md:text-7xl font-regal font-black leading-tight text-white uppercase">COMMENCE <br />THE <span className="italic champagne-gradient">PROXIMITY.</span></h2>
                            <p className="text-xl text-white/40 font-light leading-relaxed">Submit your credentials for initial review. Our admissions office responds with diplomatic speed, typically within 24 hours.</p>

                            <div className="flex flex-col gap-8 pt-8">
                                {[
                                    { icon: Calendar, label: "REQUEST PRIVATE AUDIENCE" },
                                    { icon: MessageSquare, label: "SECURE WHATSAPP ADMISSIONS" }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ x: 20 }}
                                        className="flex items-center gap-8 group cursor-pointer"
                                    >
                                        <div className="h-16 w-16 glass-sculpture rounded-full flex items-center justify-center text-[#F7E7CE] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(247,231,206,0.2)] transition-all">
                                            <item.icon size={24} />
                                        </div>
                                        <span className="text-[11px] font-black uppercase tracking-[0.5em] text-white/50 group-hover:text-[#F7E7CE] transition-all">{item.label}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="glass-sculpture rounded-[60px] p-16 space-y-12 border-white/10 bg-[#0F1115]/40 relative"
                        >
                            <div className="grid gap-12">
                                <div className="grid grid-cols-2 gap-10">
                                    <div className="space-y-3">
                                        <label className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30">Head of Family</label>
                                        <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold uppercase tracking-widest text-[#F7E7CE] focus:border-[#F7E7CE] outline-none transition-all" placeholder="YOUR SURNAME" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30">Candidate Age</label>
                                        <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold uppercase tracking-widest text-white focus:border-[#F7E7CE] outline-none transition-all" placeholder="AGE" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30">Diplomatic Email</label>
                                    <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold uppercase tracking-widest text-white focus:border-[#F7E7CE] outline-none transition-all" placeholder="EMAIL ADDRESS" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30">Initial Protocol Inquiry</label>
                                    <textarea rows={2} className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold uppercase tracking-widest text-white focus:border-[#F7E7CE] outline-none transition-all resize-none" placeholder="YOUR MESSAGE"></textarea>
                                </div>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full bg-[#F7E7CE] text-[#0F1115] py-8 rounded-[30px] font-black uppercase tracking-[0.5em] text-[10px] shadow-[0_10px_30px_rgba(247,231,206,0.2)] flex items-center justify-center gap-4"
                            >
                                TRANSMIT CREDENTIALS
                                <ArrowRight size={18} />
                            </motion.button>
                        </motion.div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
