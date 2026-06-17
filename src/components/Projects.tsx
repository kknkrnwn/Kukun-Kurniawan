"use client";

import React from "react";
import { motion } from "framer-motion";
import { FolderKanban, ExternalLink, BarChart3, Binary, Cpu, Network } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  icon: React.ComponentType<{ className?: string }>;
  color: "cyan" | "blue" | "emerald";
  demoUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    title: "Interactive Data Dashboard",
    description: "A comprehensive business intelligence dashboard created to monitor organizational KPIs and generate strategic management reports. Integrates aggregated pipelines with responsive visualization components.",
    technologies: ["Python", "Tableau", "Power BI"],
    icon: BarChart3,
    color: "cyan",
    demoUrl: "#",
    githubUrl: "https://github.com/kknkrnwn/tableau-data-visualization",
  },
  {
    title: "Cancer Detection CNN",
    description: "A predictive analytics engine engineered using supervised learning algorithms. Preprocesses structural datasets, carries out feature selection, and trains classifier models to identify target behaviors.",
    technologies: ["Python", "Scikit-learn", "Pandas"],
    icon: Cpu,
    color: "blue",
    demoUrl: "#",
    githubUrl: "https://github.com/kknkrnwn/cancer-detection-cnn",
  },
  {
    title: "Network Infrastructure Projects",
    description: "Designed and configured robust network topologies using routing protocols, VLANs, subnets, and access control lists (ACLs) to ensure secure, high-availability enterprise communications.",
    technologies: ["Cisco CCNA", "Routing & Switching", "Network Security", "Infrastructure"],
    icon: Network,
    color: "emerald",
    demoUrl: "#",
    githubUrl: "https://github.com/kknkrnwn/Network-Infrastructure-Projects",
  },
  {
    title: "Web-Based Analytics System",
    description: "A complete responsive analytics platform equipped with interactive charts, user authentication, and on-demand reporting capabilities. Combines Python analytics with SQL databases.",
    technologies: ["Python", "MySQL", "Web Dev"],
    icon: Network,
    color: "cyan",
    demoUrl: "#",
    githubUrl: "https://github.com/kknkrnwn/Qc-Auditor-Pro",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-20 w-full">
      {/* Title */}
      <div className="flex flex-col mb-16 md:mb-20">
        <div className="mb-2">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            Deployments / Solutions
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue text-glow-cyan">Projects</span>
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {projects.map((project, idx) => {
          const Icon = project.icon;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-2xl relative overflow-hidden group flex flex-col justify-between h-full p-6 md:p-8"
            >
              {/* Glow Header Bar */}
              <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r transition-all duration-300 ${project.color === "cyan"
                ? "from-neon-cyan/10 via-neon-cyan to-neon-cyan/10 group-hover:shadow-[0_0_15px_var(--neon-cyan)]"
                : project.color === "blue"
                  ? "from-neon-blue/10 via-neon-blue to-neon-blue/10 group-hover:shadow-[0_0_15px_var(--neon-blue)]"
                  : "from-neon-green/10 via-neon-green to-neon-green/10 group-hover:shadow-[0_0_15px_var(--neon-green)]"
                }`} />

              <div>
                {/* Header Info */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-lg border bg-card-bg/40 border-card-border ${project.color === "cyan"
                      ? "text-neon-cyan border-neon-cyan/20"
                      : project.color === "blue"
                        ? "text-neon-blue border-neon-blue/20"
                        : "text-neon-green border-neon-green/20"
                      }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold tracking-wide text-text-primary group-hover:text-neon-cyan transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-6 font-sans">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded bg-card-bg/40 border border-card-border font-mono text-xs text-text-tertiary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-card-border/50">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-mono tracking-wider text-text-tertiary hover:text-neon-cyan transition-colors"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>SOURCE_CODE</span>
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
