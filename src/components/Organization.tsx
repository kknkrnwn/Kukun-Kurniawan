"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Gamepad2, CheckCircle2, ClipboardList } from "lucide-react";

interface OrgRole {
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
  icon: React.ComponentType<{ className?: string }>;
  color: "cyan" | "blue";
}

const organizations: OrgRole[] = [
  {
    role: "Secretary General",
    organization: "BADAN EKSEKUTIF MAHASISWA (BEM)",
    period: "Aug 2025 – Jul 2026",
    responsibilities: [
      "Oversaw administrative and secretarial functions of the Student Executive Board.",
      "Standardized organizational documentation and supported program monitoring and evaluation."
    ],
    icon: ClipboardList,
    color: "cyan",
  },
  {
    role: "Community Leader",
    organization: "Ikmi Mlbb Community",
    period: "Jan 2024 – Jan 2026",
    responsibilities: [
      "Planned and executed community events to increase member engagement.",
      "Managed community communications and social media platforms (Discord/Instagram)."
    ],
    icon: Gamepad2,
    color: "blue",
  },
  {
    role: "Chairman",
    organization: "HIMATIF",
    period: "Oct 2023 - Oct 2025",
    responsibilities: [
      "Led the planning and execution of organizational programs and events.",
      "Coordinated cross-functional teams and executive board meetings to ensure project accountability and achieve organizational goals."
    ],
    icon: Users,
    color: "cyan",
  },
];

export default function Organization() {
  return (
    <section id="organization" className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-20 w-full">
      {/* Title */}
      <div className="flex flex-col mb-16 md:mb-20">
        <div className="mb-2">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            Leadership / Involvement
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase">
          Organizational <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue text-glow-cyan">Experience</span>
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-fr">
        {organizations.map((org, idx) => {
          const Icon = org.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between h-full"
            >
              <div>
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-card-border/50 pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg border bg-cyber-bg transition-all duration-300 ${
                      org.color === "cyan" 
                        ? "border-neon-cyan/20 text-neon-cyan group-hover:border-neon-cyan group-hover:shadow-[0_0_15px_var(--neon-cyan)]" 
                        : "border-neon-blue/20 text-neon-blue group-hover:border-neon-blue group-hover:shadow-[0_0_15px_var(--neon-blue)]"
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-h-[72px] flex flex-col justify-center">
                      <h3 className={`text-lg md:text-xl font-bold text-text-primary transition-colors ${
                        org.color === "cyan" ? "group-hover:text-neon-cyan" : "group-hover:text-neon-blue"
                      }`}>
                        {org.role}
                      </h3>
                      <span className="text-xs text-text-tertiary font-medium tracking-wide mt-0.5 block">{org.organization}</span>
                    </div>
                  </div>
 
                  {/* Date Tag */}
                  <div className="flex items-center gap-2 self-start sm:self-auto bg-card-bg/40 border border-card-border px-3 py-1.5 rounded-lg font-mono text-[10px] sm:text-xs text-text-secondary">
                    <Calendar className={`h-3.5 w-3.5 ${org.color === "cyan" ? "text-neon-cyan" : "text-neon-blue"}`} />
                    <span>{org.period}</span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-3.5">
                  {org.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed">
                      <CheckCircle2 className={`h-4 w-4 mt-1 shrink-0 ${org.color === "cyan" ? "text-neon-cyan/80" : "text-neon-blue/80"}`} />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
