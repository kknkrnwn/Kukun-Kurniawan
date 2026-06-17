"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Award, FolderGit2, Users } from "lucide-react";

const stats = [
  {
    value: "2+",
    label: "Internship Experience",
    icon: Briefcase,
    color: "from-cyan-500 to-blue-500",
    shadow: "shadow-cyan-500/10",
  },
  {
    value: "15+",
    label: "Certifications",
    icon: Award,
    color: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/10",
  },
  {
    value: "10+",
    label: "Data Projects",
    icon: FolderGit2,
    color: "from-cyan-400 to-emerald-400",
    shadow: "shadow-emerald-500/10",
  },
  {
    value: "2+",
    label: "Org Leadership",
    icon: Users,
    color: "from-emerald-400 to-blue-500",
    shadow: "shadow-cyan-500/10",
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-20 w-full">
      {/* Title */}
      <div className="flex flex-col mb-16 md:mb-20">
        <div className="mb-2">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            Identity / Scope
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue text-glow-cyan">Me</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Biography (Glass Panel) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-8 glass-card p-8 md:p-10 rounded-2xl relative overflow-hidden group"
        >
          {/* Subtle neon corner indicator */}
          <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-[2px] h-8 bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></div>
            <div className="absolute top-0 right-0 w-8 h-[2px] bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></div>
          </div>
          
          <div className="space-y-6 text-text-secondary leading-relaxed font-sans text-base md:text-lg">
            <p>
              I am an Informatics Engineering student at{" "}
              <span className="text-neon-cyan font-semibold font-mono">STMIK IKMI Cirebon</span> with a primary focus in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue font-bold">
                Data Analytics, Data Science, and Business Intelligence
              </span>
              .
            </p>
            <p>
              I specialize in processing complex datasets and converting them into neat, interactive dashboard visualizations
              that drive business decisions. I enjoy diving into data exploration, statistical modeling, and machine learning techniques
              to uncover hidden patterns in structural datasets.
            </p>
            <p>
              Beyond the analytical framework, I also maintain a strong interest in{" "}
              <span className="text-text-primary font-medium">Web Development</span>, allowing me to build comprehensive, interactive, and responsive web-based dashboards. My goal is to build intelligent data applications that bring clarity and strategy to organizations.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Statistics Grid */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4 auto-rows-fr">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card hover:translate-y-[-4px] p-4 md:p-5 rounded-xl flex flex-col justify-between group cursor-default h-full"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 bg-white/5 border border-white/5 rounded-lg group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5 transition-all duration-300">
                    <Icon className="h-5 w-5 text-cyan-400" />
                  </div>
                </div>

                <div className="mt-4">
                  <div className={`text-3xl md:text-4xl font-extrabold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${stat.color} mb-1 drop-shadow-[0_0_10px_rgba(6,182,212,0.1)]`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-tertiary font-medium leading-tight">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
