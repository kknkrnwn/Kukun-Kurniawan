"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, BarChart3, GraduationCap, Lightbulb, ArrowRight } from "lucide-react";
import SkillNetwork from "./SkillNetwork";

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative z-10 min-h-screen flex items-center justify-center pt-28 md:pt-32 pb-16 px-6 md:px-16 lg:px-20 w-full overflow-hidden">
      
      {/* Decorative neon backlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        
        {/* Left Column: Text & CTA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
        >
          {/* Welcome Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full text-xs font-mono font-medium text-neon-cyan uppercase tracking-wider shadow-[0_0_15px_var(--neon-cyan)]/10">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-neon-cyan"></span>
            </span>
            <span>Hello, I'm Kukun Kurniawan</span>
          </div>

          {/* Large Headline */}
          <div className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-[1.05] select-none flex flex-col items-start gap-2">
            {/* Line 1 */}
            <span className="text-text-primary block animate-float-text-1">
              Data Analyst &amp;
            </span>
            
            {/* Line 2 (Combined Data Science + Enthusiast) */}
            <div className="flex flex-wrap items-center gap-x-4 animate-float-text-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-cyan bg-[size:200%_auto] animate-text-flow drop-shadow-[0_0_15px_var(--neon-cyan)]/35">
                Data Science
              </span>
              <span className="text-text-primary">
                Enthusiast
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-text-secondary text-base md:text-lg max-w-xl leading-relaxed font-sans">
            Informatics Engineering undergraduate with a strong interest in Data Analytics, Data Science, Machine Learning, and Web Development. Experienced in dashboard development, data visualization, quality management, and transforming complex datasets into actionable business insights.
          </p>

          {/* Information Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg pt-4">
            {/* Tag 1 */}
            <div className="flex items-center gap-3 bg-card-bg/40 border border-card-border px-4 py-3 rounded-xl hover:border-neon-cyan/20 transition-colors duration-300">
              <div className="text-neon-cyan">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-mono font-medium text-text-secondary uppercase tracking-wide">
                Cirebon, West Java, ID
              </span>
            </div>

            {/* Tag 2 */}
            <div className="flex items-center gap-3 bg-card-bg/40 border border-card-border px-4 py-3 rounded-xl hover:border-neon-cyan/20 transition-colors duration-300">
              <div className="text-neon-cyan">
                <BarChart3 className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-mono font-medium text-text-secondary uppercase tracking-wide">
                Data Analytics &amp; Vis
              </span>
            </div>

            {/* Tag 3 */}
            <div className="flex items-center gap-3 bg-card-bg/40 border border-card-border px-4 py-3 rounded-xl hover:border-neon-cyan/20 transition-colors duration-300">
              <div className="text-neon-cyan">
                <GraduationCap className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-mono font-medium text-text-secondary uppercase tracking-wide">
                Informatics Eng Student
              </span>
            </div>

            {/* Tag 4 */}
            <div className="flex items-center gap-3 bg-card-bg/40 border border-card-border px-4 py-3 rounded-xl hover:border-neon-cyan/20 transition-colors duration-300">
              <div className="text-neon-cyan">
                <Lightbulb className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-mono font-medium text-text-secondary uppercase tracking-wide">
                Machine Learning Fan
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-6 w-full sm:w-auto">
            <button
              onClick={() => handleScroll("projects")}
              className="px-8 py-3.5 bg-gradient-to-r from-neon-blue to-neon-cyan hover:opacity-90 text-white font-mono text-xs uppercase tracking-[0.2em] font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_20px_var(--neon-cyan)]/15 hover:shadow-[0_4px_25px_var(--neon-cyan)]/30 transition-all duration-300 active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => handleScroll("contact")}
              className="px-8 py-3.5 bg-card-bg border border-card-border hover:border-neon-cyan/35 text-text-secondary hover:text-neon-cyan font-mono text-xs uppercase tracking-[0.2em] font-semibold rounded-xl flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-[0.98]"
            >
              Get In Touch
            </button>
          </div>
        </motion.div>

        {/* Right Column: Skill Network Badge constellation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          <SkillNetwork />
        </motion.div>

      </div>
    </section>
  );
}
