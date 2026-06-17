"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Organization", id: "organization" },
  { name: "Projects", id: "projects" },
  { name: "Certifications", id: "certifications" },
  { name: "Contact", id: "contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for glassmorphism background trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section based on scroll position
      const scrollPosition = window.scrollY + 100;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial trigger
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scrolling when mobile menu drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
        ? "bg-cyber-bg/75 backdrop-blur-md border-b border-card-border/50 py-4"
        : "bg-transparent py-6"
        }`}
    >
      <div className="w-full px-6 md:px-16 lg:px-20 flex items-center justify-between">
        {/* Logo and Subtitle */}
        <a href="#" className="flex flex-col group">
          <span className="text-xl md:text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-text-primary via-neon-cyan to-neon-blue group-hover:text-glow-cyan transition-glow">
            KUKUN KURNIAWAN
          </span>
          <span className="text-[8px] sm:text-[10px] font-mono tracking-[0.12em] sm:tracking-[0.25em] text-neon-cyan/80 uppercase mt-0.5 leading-tight max-w-[220px] sm:max-w-none block">
            Data Analyst & Data Science Enthusiast
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`text-sm font-medium tracking-wide uppercase transition-colors relative py-1 hover:text-neon-cyan ${activeSection === item.id ? "text-neon-cyan" : "text-text-secondary"
                }`}
            >
              {item.name}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-neon-blue to-neon-cyan shadow-[0_0_8px_#06b6d4]" />
              )}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        {/* Status Badge (Desktop) */}
        <div className="hidden md:flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.05)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-mono font-medium text-emerald-400 uppercase tracking-wider">
            Available
          </span>
        </div>

        {/* Mobile Menu Button & Theme Toggle */}
        <div className="flex items-center space-x-3 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-text-secondary hover:text-neon-cyan transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[73px] z-40 w-full h-[calc(100vh-73px)] bg-cyber-bg/95 backdrop-blur-xl border-t border-card-border/50 flex flex-col justify-between p-8 transition-transform duration-300 lg:hidden ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex flex-col space-y-6 mt-8">
          {navItems.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`text-2xl font-bold tracking-widest uppercase transition-colors flex items-center justify-between pb-4 border-b border-card-border/30 ${activeSection === item.id
                ? "text-neon-cyan"
                : "text-text-secondary hover:text-neon-cyan"
                }`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <span>{item.name}</span>
              <ArrowUpRight className="h-5 w-5 opacity-50" />
            </a>
          ))}
        </div>

        {/* Status Badge (Mobile Drawer Bottom) */}
        <div className="flex items-center justify-center space-x-3 bg-emerald-500/10 border border-emerald-500/20 py-4 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.05)] w-full mb-12">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono font-medium text-emerald-400 uppercase tracking-wider">
            Available
          </span>
        </div>
      </div>
    </header>
  );
}
