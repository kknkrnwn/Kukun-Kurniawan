"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Award, Code2, Network } from "lucide-react";
import {
  BnspIcon,
  CiscoIcon,
  LinuxIcon,
  OracleIcon,
  DtaIcon,
  PythonIcon,
  CPlusPlusIcon,
  ForageIcon,
} from "./BrandIcons";

interface Certificate {
  title: string;
  category: "data" | "networking" | "cyber" | "development";
  icon: React.ComponentType<{ className?: string }>;
  issuer: string;
}

const certs: Certificate[] = [
  {
    title: "Junior Web Developer",
    category: "development",
    icon: Code2,
    issuer: "BNSP Indonesia / Vocational",
  },
  {
    title: "Junior Network Administrator",
    category: "networking",
    icon: Network,
    issuer: "BNSP Indonesia / Vocational",
  },
  {
    title: "CCNA Enterprise Networking, Security and Automation",
    category: "networking",
    icon: CiscoIcon,
    issuer: "Cisco Networking Academy",
  },
  {
    title: "CCNAv7 Switching, Routing and Wireless Essentials",
    category: "networking",
    icon: CiscoIcon,
    issuer: "Cisco Networking Academy",
  },
  {
    title: "CCNAv7 Introduction to Networks",
    category: "networking",
    icon: CiscoIcon,
    issuer: "Cisco Networking Academy",
  },
  {
    title: "Linux Essentials",
    category: "development",
    icon: LinuxIcon,
    issuer: "NDG Linux / Cisco Academy",
  },
  {
    title: "Database Programming with SQL",
    category: "data",
    icon: OracleIcon,
    issuer: "Oracle Academy",
  },
  {
    title: "Cyber Threat Management",
    category: "cyber",
    icon: CiscoIcon,
    issuer: "Cisco Networking Academy",
  },
  {
    title: "Data Engineering Master Certification",
    category: "data",
    icon: DtaIcon,
    issuer: "Digital Technology Academy",
  },
  {
    title: "Data Engineering Professional Certification",
    category: "data",
    icon: DtaIcon,
    issuer: "Digital Technology Academy",
  },
  {
    title: "PCAP Programming Essentials in Python",
    category: "data",
    icon: PythonIcon,
    issuer: "Python Institute / Cisco Academy",
  },
  {
    title: "CPA Programming Essentials in C++",
    category: "development",
    icon: CPlusPlusIcon,
    issuer: "C++ Institute / Cisco Academy",
  },
  {
    title: "Network Security",
    category: "cyber",
    icon: CiscoIcon,
    issuer: "Cisco Networking Academy",
  },
  {
    title: "Introduction to IoT and Digital Transformation",
    category: "networking",
    icon: CiscoIcon,
    issuer: "Cisco Networking Academy",
  },
  {
    title: "Junior Cybersecurity Analyst",
    category: "cyber",
    icon: CiscoIcon,
    issuer: "Cisco Networking Academy",
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    category: "data",
    icon: ForageIcon,
    issuer: "Forage / Accenture",
  },
];

const getLogoStyles = (issuer: string) => {
  const lower = issuer.toLowerCase();
  if (lower.includes("cisco")) {
    return {
      borderColor: "border-[#E37033]/30 group-hover:border-[#E37033]/60",
      iconColor: "text-[#E37033]",
      bgColor: "bg-[#E37033]/5",
    };
  }
  if (lower.includes("bnsp")) {
    return {
      borderColor: "border-blue-500/30 group-hover:border-blue-400/60",
      iconColor: "text-blue-400",
      bgColor: "bg-blue-500/5",
    };
  }
  if (lower.includes("oracle")) {
    return {
      borderColor: "border-red-500/30 group-hover:border-red-400/60",
      iconColor: "text-red-400",
      bgColor: "bg-red-500/5",
    };
  }
  if (lower.includes("linux")) {
    return {
      borderColor: "border-slate-500/30 group-hover:border-slate-400/60",
      iconColor: "text-slate-400 group-hover:text-slate-300",
      bgColor: "bg-slate-500/5",
    };
  }
  if (lower.includes("digital technology")) {
    return {
      borderColor: "border-cyan-500/30 group-hover:border-cyan-400/60",
      iconColor: "text-cyan-400",
      bgColor: "bg-cyan-500/5",
    };
  }
  if (lower.includes("python")) {
    return {
      borderColor: "border-amber-500/30 group-hover:border-amber-400/60",
      iconColor: "text-amber-400",
      bgColor: "bg-amber-500/5",
    };
  }
  if (lower.includes("c++")) {
    return {
      borderColor: "border-sky-500/30 group-hover:border-sky-400/60",
      iconColor: "text-sky-400",
      bgColor: "bg-sky-500/5",
    };
  }
  return {
    borderColor: "border-indigo-500/30 group-hover:border-indigo-400/60",
    iconColor: "text-indigo-400",
    bgColor: "bg-indigo-500/5",
  };
};

const categories = [
  { id: "all", label: "ALL_CREDENTIALS" },
  { id: "data", label: "DATA_&_ANALYTICS" },
  { id: "networking", label: "NETWORKING" },
  { id: "cyber", label: "CYBER_SECURITY" },
  { id: "development", label: "DEV_&_SYSTEMS" },
];

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCerts = useMemo(() => {
    return certs.filter((cert) => {
      const matchesCategory = selectedCategory === "all" || cert.category === selectedCategory;
      const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="certifications" className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-20 w-full">
      {/* Title */}
      <div className="flex flex-col mb-12 md:mb-16">
        <div className="mb-2">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            Validation / Verification
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase">
          Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue text-glow-cyan">Certifications</span>
        </h2>
      </div>

      {/* Control Panel (Search and Category Filters) */}
      <div className="flex flex-col lg:flex-row items-center gap-6 justify-between mb-12 border-b border-card-border/50 pb-8">
        {/* Categories Tabs */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg font-mono text-xs tracking-wider border cursor-pointer transition-all duration-300 ${
                selectedCategory === cat.id
                  ? "bg-neon-cyan/10 border-neon-cyan text-neon-cyan shadow-[0_0_15px_var(--neon-cyan)] font-bold"
                  : "bg-card-bg/40 border-card-border/50 text-text-tertiary hover:text-text-primary hover:border-card-border"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:max-w-md flex items-center">
          <Search className="absolute left-3.5 h-4.5 w-4.5 text-text-muted pointer-events-none" />
          <input
            type="text"
            placeholder="FILTER BY KEYWORD..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-card-bg/40 border border-card-border focus:border-neon-cyan focus:shadow-[0_0_15px_var(--neon-cyan)] focus:outline-none pl-11 pr-4 py-2.5 rounded-xl font-mono text-xs tracking-wider text-text-primary placeholder-text-muted transition-all duration-300"
          />
        </div>
      </div>

      {/* Grid Display */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredCerts.map((cert, idx) => {
            const Icon = cert.icon;
            
            return (
              <motion.div
                key={cert.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-5 rounded-xl flex flex-col justify-between group hover:translate-y-[-2px] relative overflow-hidden"
              >
                {/* Glow Ring inside card */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-cyan-500/0 group-hover:bg-cyan-500/5 rounded-bl-full transition-all duration-300 pointer-events-none" />
                
                <div>
                  {/* Badge & Category Indicator */}
                  <div className="flex items-center justify-between mb-4">
                    {(() => {
                      const styles = getLogoStyles(cert.issuer);
                      return (
                        <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${styles.bgColor} ${styles.borderColor} ${styles.iconColor}`}>
                          <Icon className="h-8.5 w-8.5 transition-transform duration-300 group-hover:scale-105" />
                        </div>
                      );
                    })()}
                    <span className="text-[9px] font-mono text-text-muted uppercase tracking-widest bg-card-bg/40 px-2 py-0.5 rounded border border-card-border">
                      {cert.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold tracking-wide text-text-primary group-hover:text-neon-cyan transition-colors leading-snug line-clamp-2 min-h-[40px] mb-2 font-mono">
                    {cert.title}
                  </h3>
                </div>

                {/* Issuer */}
                <div className="mt-4 pt-3 border-t border-card-border/50 flex items-center justify-between text-[10px] text-text-muted font-mono uppercase tracking-wider">
                  <span className="truncate max-w-[80%]">{cert.issuer}</span>
                  <Award className="h-3.5 w-3.5 text-text-muted shrink-0 group-hover:text-neon-cyan/70 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Empty Search Result */}
        {filteredCerts.length === 0 && (
          <div className="col-span-full py-16 text-center glass-card rounded-2xl flex flex-col items-center justify-center p-8">
            <Award className="h-10 w-10 text-text-muted mb-4 animate-pulse" />
            <p className="text-sm font-mono text-text-tertiary uppercase tracking-widest">
              No matching credentials found in database
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
