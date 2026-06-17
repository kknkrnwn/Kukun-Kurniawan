"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Building2, CheckCircle2 } from "lucide-react";

interface Role {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
  color: "cyan" | "blue";
}

const experiences: Role[] = [
  {
    role: "Quality Control",
    company: "Master Media Group",
    period: "December 2025 – January 2026",
    responsibilities: [
      "Conducted extensive hardware quality inspections on tech deployments.",
      "Performed software functionality testing to ensure correct system performance.",
      "Verified network connectivity and communications interfaces across hardware suites.",
      "Executed inventory validations and quality reconciliation checklists.",
      "Drafted daily quality control reports for operations management review."
    ],
    color: "blue",
  },
  {
    role: "Data Application Management",
    company: "Diskominfo Kabupaten Cirebon",
    period: "March 2025 – May 2025",
    responsibilities: [
      "Analyzed cross-agency public datasets for regional reporting.",
      "Generated actionable strategic insights for government planning boards.",
      "Developed high-fidelity Tableau dashboards to visualize key administrative metrics.",
      "Designed and deployed responsive KPI reporting templates for local agencies.",
      "Contributed to Pusdatin data portal UI/UX interface development and prototyping."
    ],
    color: "cyan",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-20 w-full">
      {/* Title */}
      <div className="flex flex-col mb-16 md:mb-20">
        <div className="mb-2">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            History / Milestones
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase">
          Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue text-glow-cyan">Experience</span>
        </h2>
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l-2 border-card-border/50 pl-8 md:pl-12 space-y-12 md:space-y-16">
        
        {/* Glow Line Overlay (Cyan/Blue gradient) */}
        <div className="absolute top-0 bottom-0 left-[-2px] w-[2px] bg-gradient-to-b from-neon-blue via-neon-cyan to-transparent pointer-events-none" />

        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: idx * 0.15 }}
            className="relative group"
          >
            {/* Timeline pulsing node */}
            <span className={`absolute left-[-41px] md:left-[-57px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-cyber-bg border transition-all duration-300 ${
              exp.color === "cyan" 
                ? "border-neon-cyan group-hover:shadow-[0_0_15px_var(--neon-cyan)]" 
                : "border-neon-blue group-hover:shadow-[0_0_15px_var(--neon-blue)]"
            }`}>
              <span className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125 ${
                exp.color === "cyan" ? "bg-cyan-400" : "bg-blue-400"
              }`} />
            </span>

            {/* Content Glass Card */}
            <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden">
              
              {/* Heading Section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-card-border/50 pb-4 mb-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-neon-cyan transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-text-tertiary mt-1.5 font-medium">
                    <Building2 className="h-4 w-4 text-text-muted" />
                    <span className="text-sm tracking-wide">{exp.company}</span>
                  </div>
                </div>

                {/* Date Tag */}
                <div className="flex items-center gap-2 self-start md:self-auto bg-card-bg/40 border border-card-border px-3 py-1.5 rounded-lg font-mono text-xs text-text-secondary">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Responsibilities List */}
              <ul className="space-y-3.5">
                {exp.responsibilities.map((resp, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-3 text-text-secondary text-sm md:text-base leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-neon-cyan/80 mt-1 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
