"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, Globe, Zap } from "lucide-react";
import { Marquee } from "@/components/Marquee";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
        type: "spring",
        stiffness: 50
      }
    }
  };

  const revealVariants: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  return (
    <div className="bg-transparent selection:bg-[#F7E7CE] selection:text-[#020202]">
      {/* Centered Luxury Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-48 pb-20">
        <div className="absolute inset-0 spotlight z-0" />

        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center flex-1 flex flex-col justify-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-12"
          >
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-black leading-[1.1] text-white tracking-tight"
            >
              Cultivating Excellence, <br />
              <span className="champagne-gradient italic">Inspiring Leadership.</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-white/50 leading-relaxed max-w-3xl mx-auto font-light">
              A world-class pedagogical environment dedicated to nurturing the next generation of global innovators and thinkers. Intellectual mastery meets aristocratic character.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link
                href="/admissions"
                className="group relative px-12 py-5 bg-white text-[#020202] font-black uppercase text-[11px] tracking-[0.4em] rounded-xl hover:bg-[#F7E7CE] transition-all"
              >
                Enroll Now
              </Link>
              <Link
                href="/academics"
                className="group px-12 py-5 bg-white/5 border border-white/20 text-white font-black uppercase text-[11px] tracking-[0.4em] rounded-xl hover:bg-white/10 transition-all"
              >
                Our Programs
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="h-10 w-[1px] bg-gradient-to-b from-[#F7E7CE] to-transparent opacity-50" />
        </motion.div>
      </section>

      {/* Global Marquee - Full Width */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="w-full relative z-10 py-2 border-y border-white/5 bg-white/[0.01] overflow-hidden"
      >
        <Marquee
          items={[
            "Equestrian Club",
            "Philharmonic Orchestra",
            "Debate Society",
            "STEM Lab",
            "Diplomatic Council",
            "Fine Arts Tier",
            "Sovereign Sports",
            "Elite Chess Circle",
            "Global Ethics Forum"
          ]}
        />
      </motion.div>

      {/* Philosophy Overhaul */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="py-40 relative"
      >
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "TOTAL SAFETY", desc: "A sanctuary of physical and digital security, uncompromising and absolute." },
              { icon: Globe, title: "GLOBAL MASTERY", desc: "A curriculum designed for world-class competition and diplomatic foresight." },
              { icon: Zap, title: "ELITE PROGRESSION", desc: "Accelarated learning pathways for minds that refuse to be ordinary." }
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-sculpture p-16 space-y-8 hover:bg-white/[0.04] transition-all group cursor-default rounded-[40px]"
              >
                <div className="h-14 w-14 bg-white/5 rounded-2xl flex items-center justify-center text-[#F7E7CE] group-hover:rotate-[360deg] transition-transform duration-1000">
                  <item.icon size={24} />
                </div>
                <h3 className="text-2xl font-regal text-white">{item.title}</h3>
                <p className="text-white/40 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Luxury Quote Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={revealVariants}
        className="py-40 text-center relative overflow-hidden"
      >
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#F7E7CE] mb-10 block">The Academy Creed</span>
          <h2 className="text-4xl md:text-5xl font-regal font-light italic leading-tight text-white/90">
            "Excellence is not a singular act, but a couture habit woven into every hour of our campus life."
          </h2>
        </div>
      </motion.section>
    </div>
  );
}
