"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-20 w-full">
      {/* Title */}
      <div className="flex flex-col mb-12 md:mb-16">
        <div className="mb-2">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            Connection / Terminal
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase">
          Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue text-glow-cyan">Together</span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto space-y-12 text-center">
        <p className="text-text-secondary leading-relaxed font-sans text-base md:text-lg max-w-2xl mx-auto">
          Feel free to reach out for internship opportunities, collaborations, or discussions about data analytics, machine learning, and web technology. Let's build something meaningful.
        </p>

        {/* 2x2 or 4x1 responsive grid layout of cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">

          {/* Card 1: Email */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-6 rounded-2xl flex flex-col items-center justify-between text-center min-h-[180px] group"
          >
            <div className="p-3.5 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20 text-neon-cyan shadow-[0_0_15px_var(--neon-cyan)]/25 group-hover:shadow-[0_0_20px_var(--neon-cyan)]/50 transition-all duration-300">
              <Mail className="h-6 w-6" />
            </div>
            <div className="flex flex-col items-center mt-4 w-full">
              <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">EMAIL_ADDRESS</span>
              <a
                href="mailto:kukunkurniawan1933@gmail.com"
                className="text-xs font-semibold text-text-primary hover:text-neon-cyan transition-colors font-mono mt-1.5 truncate max-w-full block"
              >
                kukunkurniawan1933@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Card 2: Location */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-6 rounded-2xl flex flex-col items-center justify-between text-center min-h-[180px] group"
          >
            <div className="p-3.5 rounded-lg bg-neon-blue/5 border border-neon-blue/20 text-neon-blue shadow-[0_0_15px_var(--neon-blue)]/25 group-hover:shadow-[0_0_20px_var(--neon-blue)]/50 transition-all duration-300">
              <MapPin className="h-6 w-6" />
            </div>
            <div className="flex flex-col items-center mt-4">
              <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">LOCATION</span>
              <span className="text-sm font-semibold text-text-primary font-mono mt-1.5 leading-snug">
                Cirebon, West Java, Indonesian
              </span>
            </div>
          </motion.div>

          {/* Card 3: LinkedIn */}
          <motion.a
            href="https://linkedin.com/in/kukunkurniawan"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-6 rounded-2xl flex flex-col items-center justify-between text-center min-h-[180px] group cursor-pointer hover:bg-[#0077b5]/5 hover:border-[#0077b5]/30 hover:shadow-[0_0_20px_rgba(0,119,181,0.15)] w-full"
          >
            <div className="p-3.5 rounded-lg bg-card-bg/40 border border-card-border text-text-tertiary group-hover:text-[#0077b5] group-hover:border-[#0077b5]/20 transition-all duration-300">
              <LinkedinIcon className="h-6 w-6" />
            </div>
            <div className="flex flex-col items-center mt-4 w-full">
              <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">CONNECT</span>
              <span className="text-xs font-semibold text-text-primary mt-1.5 font-mono truncate max-w-full block">
                linkedin.com/in/kukunkurniawan
              </span>
            </div>
          </motion.a>

          {/* Card 4: GitHub */}
          <motion.a
            href="https://github.com/kknkrnwn"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card p-6 rounded-2xl flex flex-col items-center justify-between text-center min-h-[180px] group cursor-pointer hover:bg-[#8f58f5]/5 hover:border-[#8f58f5]/30 hover:shadow-[0_0_20px_rgba(143,88,245,0.15)] w-full"
          >
            <div className="p-3.5 rounded-lg bg-card-bg/40 border border-card-border text-text-tertiary group-hover:text-[#8f58f5] group-hover:border-[#8f58f5]/20 transition-all duration-300">
                <GithubIcon className="h-6 w-6" />
              </div>
              <div className="flex flex-col items-center mt-4 w-full">
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">SOURCE_CODE</span>
                <span className="text-xs font-semibold text-text-primary mt-1.5 font-mono truncate max-w-full block">
                github.com/kknkrnwn
              </span>
            </div>
          </motion.a>

        </div>
      </div>
    </section>
  );
}
