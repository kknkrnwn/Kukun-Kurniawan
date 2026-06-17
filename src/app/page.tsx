"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ParticlesBackground from "../components/ParticlesBackground";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Organization from "../components/Organization";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [loadingLogs, setLoadingLogs] = useState<string[]>([]);

  useEffect(() => {
    // Cyberpunk boot-up sequence simulation logs
    const logs = [
      "CRITICAL_SYSTEM_BOOTING...",
      "INITIALIZING DATA ANALYTICS INTEGRATIONS...",
      "IMPORTING LIBRARIES (SCIKIT-LEARN, PANDAS, TABLEAU)...",
      "ESTABLISHING DATABASE NETWORK LINK: OK",
      "LOADING SKILLS MATRIX CLUSTERS...",
      "RESOLVING AUTHORIZED CREDENTIALS...",
      "DECRYPTING ENCRYPTED ASSETS...",
      "BOOT SYSTEM COMPLETE."
    ];

    let currentLogIndex = 0;
    
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setLoadingLogs((prev) => [...prev, `[SYS] ${logs[currentLogIndex]}`]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        // Add a slight delay before hiding the loader for smoothness
        setTimeout(() => {
          setLoading(false);
        }, 600);
      }
    }, 280);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          /* Hacking / Booting Loading Screen */
          <motion.div
            key="loader"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#050816] flex items-center justify-center p-6"
          >
            <div className="w-full max-w-2xl font-mono text-xs md:text-sm text-cyan-400 space-y-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                </span>
                <span className="font-bold tracking-widest uppercase text-slate-100">
                  SYSTEM CORE DIAGNOSTIC
                </span>
              </div>

              {/* Loader Terminal Log Output */}
              <div className="bg-[#0a0f1e] border border-cyan-500/20 rounded-xl p-5 md:p-6 space-y-2.5 h-[280px] overflow-y-auto shadow-[0_0_30px_rgba(6,182,212,0.05)] select-none">
                {loadingLogs.map((log, index) => (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={index}
                    className="leading-relaxed text-slate-300"
                  >
                    {log}
                  </motion.div>
                ))}
                <div className="terminal-cursor text-cyan-400" />
              </div>
              
              <div className="text-right text-[10px] text-slate-500 uppercase tracking-widest">
                VER_0.4.2_STABLE
              </div>
            </div>
          </motion.div>
        ) : (
          /* Main Application Page */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col relative"
          >
            {/* Background Canvas Particles */}
            <ParticlesBackground />

            {/* Background High Tech Matrix Grids */}
            <div className="fixed inset-0 grid-overlay z-0 pointer-events-none" />

            {/* Navigation Header */}
            <Header />

            {/* Main Sections Wrapper */}
            <main className="flex-1 relative z-10">
              <Hero />
              
              {/* Animated Divider */}
              <div className="w-full px-6 md:px-16 lg:px-20 pointer-events-none">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
              </div>

              <About />
              
              <div className="w-full px-6 md:px-16 lg:px-20 pointer-events-none">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
              </div>

              <Skills />
              
              <div className="w-full px-6 md:px-16 lg:px-20 pointer-events-none">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
              </div>

              <Experience />
              
              <div className="w-full px-6 md:px-16 lg:px-20 pointer-events-none">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
              </div>

              <Organization />

              <div className="w-full px-6 md:px-16 lg:px-20 pointer-events-none">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
              </div>

              <Projects />
              
              <div className="w-full px-6 md:px-16 lg:px-20 pointer-events-none">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
              </div>

              <Certifications />
              
              <div className="w-full px-6 md:px-16 lg:px-20 pointer-events-none">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
              </div>

              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
