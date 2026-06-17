"use client";

import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-card-border bg-cyber-bg/90 backdrop-blur-md py-12 px-6 md:px-12 mt-auto">
      <div className="w-full px-6 md:px-16 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Left Side: Copyright & Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <p className="text-sm text-text-tertiary">
            &copy; 2026 Kukun Kurniawan. All rights reserved.
          </p>

        </div>

        {/* Center/Right: Social Links */}
        <div className="flex items-center space-x-4">
          <a
            href="https://linkedin.com/in/kukunkurniawan"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-card-bg/40 border border-card-border rounded-lg text-text-tertiary hover:text-[#0077b5] hover:border-[#0077b5]/30 hover:shadow-[0_0_15px_rgba(0,119,181,0.2)] transition-all duration-300"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href="https://github.com/kknkrnwn"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-card-bg/40 border border-card-border rounded-lg text-text-tertiary hover:text-[#8f58f5] hover:border-[#8f58f5]/30 hover:shadow-[0_0_15px_rgba(143,88,245,0.25)] transition-all duration-300"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href="mailto:kukunkurniawan1933@gmail.com"
            className="p-3 bg-card-bg/40 border border-card-border rounded-lg text-text-tertiary hover:text-neon-cyan hover:border-neon-cyan/30 hover:shadow-[0_0_15px_var(--neon-cyan)]/25 transition-all duration-300"
            aria-label="Send Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>

        {/* Right Side: Scroll to Top */}
        <button
          onClick={scrollToTop}
          className="group p-3 bg-card-bg/40 border border-card-border rounded-lg text-text-tertiary hover:text-neon-cyan hover:border-neon-cyan/30 hover:shadow-[0_0_15px_var(--neon-cyan)]/25 transition-all duration-300 cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5 group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
