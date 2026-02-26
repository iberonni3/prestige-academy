"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, Home, BookOpen, Trophy, Image as ImageIcon, Users, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/", icon: Home },
        { name: "Academics", href: "/academics", icon: BookOpen },
        { name: "Achievements", href: "/achievements", icon: Trophy },
        { name: "Co-Curricular", href: "/co-curricular", icon: Users },
        { name: "Gallery", href: "/gallery", icon: ImageIcon },
        { name: "Admissions", href: "/admissions", icon: MessageSquare },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 px-6">
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                    "relative flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-2xl transition-all duration-700",
                    isScrolled ? "glass-sculpture border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl" : "bg-white/[0.02] border border-white/5 backdrop-blur-md"
                )}
            >
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="h-9 w-9 bg-[#F7E7CE] rounded-xl flex items-center justify-center font-black text-[#020202] text-[10px] shadow-[0_0_20px_rgba(247,231,206,0.3)] group-hover:scale-110 transition-transform">
                        PA
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Prestige</span>
                        <span className="text-[7px] font-bold uppercase tracking-[0.2em] text-[#F7E7CE]/60 mt-0.5">Academy</span>
                    </div>
                </Link>

                {/* Desktop Nav Items Centered */}
                <div className="hidden lg:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="group relative px-5 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all"
                        >
                            <motion.span
                                className="relative z-10 block"
                                whileHover={{ x: [0, -2, 2, -2, 0], y: [0, -1, 1, -1, 0] }}
                                transition={{ duration: 0.3 }}
                            >
                                {link.name}
                            </motion.span>
                            <motion.div
                                className="absolute bottom-0 left-5 right-5 h-[1px] bg-[#F7E7CE]"
                                initial={{ scaleX: 0, opacity: 0 }}
                                whileHover={{ scaleX: 1, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                layoutId="navUnderline"
                            />
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/admissions"
                        className="hidden sm:flex items-center gap-3 bg-white text-[#020202] px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#F7E7CE] transition-all"
                    >
                        Admission
                        <ArrowRight size={14} />
                    </Link>
                    <button
                        className="lg:hidden p-2 text-white/40 hover:text-white transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.div>

            {/* Mobile Fullscreen Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#0F1115]/95 backdrop-blur-2xl z-[60] flex flex-col items-center justify-center"
                    >
                        <button
                            className="absolute top-10 right-10 p-4 text-white hover:rotate-90 transition-transform"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <X size={32} />
                        </button>
                        <div className="flex flex-col gap-8 text-center">
                            {navLinks.map((link, idx) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-4xl md:text-6xl font-regal font-black uppercase text-white hover:text-[#F7E7CE] transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
