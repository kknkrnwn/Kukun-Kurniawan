"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, BarChart2, Brain, Database, Eye, Network } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  color: "cyan" | "blue" | "emerald";
  items: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: Code2,
    color: "cyan",
    items: ["Python", "SQL"],
  },
  {
    title: "Data Analytics",
    icon: BarChart2,
    color: "blue",
    items: ["Data Visualization", "Dashboard Development", "Data Exploration", "Feature Engineering"],
  },
  {
    title: "Machine Learning",
    icon: Brain,
    color: "emerald",
    items: ["Classification", "Regression", "Clustering", "Supervised Learning", "Unsupervised Learning"],
  },
  {
    title: "Database Systems",
    icon: Database,
    color: "cyan",
    items: ["MySQL", "Oracle Database"],
  },
  {
    title: "Visualization Tools",
    icon: Eye,
    color: "blue",
    items: ["Tableau", "Power BI"],
  },
  {
    title: "Networking",
    icon: Network,
    color: "emerald",
    items: ["Cisco CCNA", "Network Administration", "Cybersecurity Fundamentals", "Network Troubleshooting"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-20 w-full">
      {/* Title */}
      <div className="flex flex-col mb-16 md:mb-20">
        <div className="mb-2">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            Capabilities / Inventory
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase">
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue text-glow-cyan">Skills</span>
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {skillCategories.map((category, idx) => {
          const Icon = category.icon;
          
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Glowing Corner Hover Effect */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-500/0 to-cyan-500/5 group-hover:to-cyan-500/10 rounded-bl-full transition-all duration-500 pointer-events-none" />

              <div>
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl border transition-all duration-300 ${
                    category.color === "cyan" 
                      ? "bg-cyan-500/5 border-cyan-500/20 text-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]" 
                      : category.color === "blue"
                      ? "bg-blue-500/5 border-blue-500/20 text-blue-400 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                      : "bg-emerald-500/5 border-emerald-500/20 text-emerald-400 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold font-mono tracking-wide text-text-primary group-hover:text-neon-cyan transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium font-mono tracking-wide border border-card-border bg-card-bg/40 text-text-secondary hover:text-text-primary hover:border-neon-cyan/50 hover:bg-neon-cyan/5 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom decorative bar */}
              <div className={`mt-8 h-1 w-full rounded-full bg-gradient-to-r transition-all duration-500 ${
                category.color === "cyan" 
                  ? "from-cyan-500/20 to-blue-500/0 group-hover:from-cyan-500/60" 
                  : category.color === "blue"
                  ? "from-blue-500/20 to-emerald-500/0 group-hover:from-blue-500/60"
                  : "from-emerald-500/20 to-cyan-500/0 group-hover:from-emerald-500/60"
              }`} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
