import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-transparent border-t border-white/5 pt-32 pb-16">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 bg-[#F7E7CE] rounded-full flex items-center justify-center font-bold text-[#0F1115]">
                                PA
                            </div>
                            <span className="text-xl font-regal font-black tracking-[0.2em] text-white">PRESTIGE</span>
                        </div>
                        <p className="text-white/30 text-sm leading-relaxed font-light">
                            Crafting a legacy of excellence for the next generation of global leaders. Intellectual mastery. Aristocratic character.
                        </p>
                        <div className="flex gap-6">
                            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#F7E7CE] hover:text-[#0F1115] transition-all transform hover:-translate-y-1">
                                <Instagram size={16} />
                            </Link>
                            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#F7E7CE] hover:text-[#0F1115] transition-all transform hover:-translate-y-1">
                                <Linkedin size={16} />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#F7E7CE] mb-10">Academy Routes</h4>
                        <ul className="space-y-6 text-xs font-bold uppercase tracking-widest text-white/40">
                            <li><Link href="/academics" className="hover:text-white transition-colors">Academics</Link></li>
                            <li><Link href="/admissions" className="hover:text-white transition-colors">Admissions Hub</Link></li>
                            <li><Link href="/achievements" className="hover:text-white transition-colors">Achievements</Link></li>
                            <li><Link href="/gallery" className="hover:text-white transition-colors">Legacy Gallery</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#F7E7CE] mb-10">Communications</h4>
                        <ul className="space-y-6 text-xs text-white/40">
                            <li className="flex items-start gap-4">
                                <MapPin size={16} className="text-[#F7E7CE] shrink-0" />
                                <span className="leading-relaxed">123 Academy Heights, <br />Prestigious City, PC 54321</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone size={16} className="text-[#F7E7CE]" />
                                <span>+1 (555) 000-ACAD</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Mail size={16} className="text-[#F7E7CE]" />
                                <span>admissions@prestige.edu</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#F7E7CE] mb-10">Inquiry</h4>
                        <p className="text-xs text-white/30 mb-8 font-light leading-relaxed">Join our private mailing list for admission cycle announcements and campus event insights.</p>
                        <form className="space-y-4">
                            <input
                                type="email"
                                placeholder="PROSPECTIVE EMAIL"
                                className="w-full bg-white/5 border-b border-white/10 py-3 text-[10px] tracking-widest text-white focus:border-[#F7E7CE] outline-none transition-colors"
                            />
                            <button className="w-full bg-[#F7E7CE]/10 text-[#F7E7CE] border border-[#F7E7CE]/20 font-black uppercase tracking-[0.3em] text-[10px] py-4 rounded-xl hover:bg-[#F7E7CE] hover:text-[#0F1115] transition-all">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-12 flex flex-col md:row items-center justify-between text-[9px] font-bold uppercase tracking-[0.4em] text-white/20 gap-8">
                    <p>© 2026 THE PRESTIGE ACADEMY. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-12">
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
