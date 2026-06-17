"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CiscoIcon,
  PythonIcon,
  OracleIcon,
  LinuxIcon,
  TableauIcon,
  PowerBiIcon,
  MySqlIcon,
  GoogleColabIcon,
  VsCodeIcon,
  MachineLearningIcon,
  GitIcon,
  OpenAiIcon,
} from "./BrandIcons";

interface SkillNode {
  id: string;
  name: string;
  x: number; // percentage width
  y: number; // percentage height
  icon: React.ComponentType<{ className?: string }>;
  color: "cyan" | "blue" | "emerald";
  floatAnim: string; // Tailwind float animation class
  brandColor: string; // original brand logo color
}

interface SkillEdge {
  from: string;
  to: string;
}

const nodes: SkillNode[] = [
  { id: "python", name: "Python", x: 45, y: 45, icon: PythonIcon, color: "cyan", floatAnim: "animate-float-1", brandColor: "#3776AB" },
  { id: "tableau", name: "Tableau", x: 18, y: 55, icon: TableauIcon, color: "cyan", floatAnim: "animate-float-3", brandColor: "#E97627" },
  { id: "powerbi", name: "Power BI", x: 35, y: 60, icon: PowerBiIcon, color: "blue", floatAnim: "animate-float-1", brandColor: "#F2C811" },
  { id: "oracle", name: "Oracle", x: 35, y: 80, icon: OracleIcon, color: "cyan", floatAnim: "animate-float-2", brandColor: "#F80000" },
  { id: "mysql", name: "MySQL", x: 82, y: 45, icon: MySqlIcon, color: "blue", floatAnim: "animate-float-1", brandColor: "#00758F" },
  { id: "colab", name: "Google Colab", x: 25, y: 25, icon: GoogleColabIcon, color: "cyan", floatAnim: "animate-float-1", brandColor: "#F9AB00" },
  { id: "vscode", name: "VS Code", x: 65, y: 35, icon: VsCodeIcon, color: "blue", floatAnim: "animate-float-2", brandColor: "#007ACC" },
  { id: "cisco", name: "Cisco", x: 80, y: 65, icon: CiscoIcon, color: "emerald", floatAnim: "animate-float-3", brandColor: "#00b0ff" },
  { id: "linux", name: "Linux", x: 55, y: 75, icon: LinuxIcon, color: "emerald", floatAnim: "animate-float-2", brandColor: "#FFA500" },
  { id: "ml", name: "Machine Learning", x: 50, y: 20, icon: MachineLearningIcon, color: "cyan", floatAnim: "animate-float-2", brandColor: "#10B981" },
  { id: "ai", name: "AI", x: 68, y: 18, icon: OpenAiIcon, color: "emerald", floatAnim: "animate-float-1", brandColor: "#10B981" },
  { id: "git", name: "Git", x: 15, y: 38, icon: GitIcon, color: "blue", floatAnim: "animate-float-3", brandColor: "#F05032" },
];

const edges: SkillEdge[] = [
  { from: "python", to: "ml" },
  { from: "python", to: "colab" },
  { from: "python", to: "vscode" },
  { from: "python", to: "mysql" },
  { from: "python", to: "oracle" },
  { from: "python", to: "linux" },
  { from: "python", to: "git" },
  { from: "python", to: "ai" },
  { from: "vscode", to: "linux" },
  { from: "vscode", to: "colab" },
  { from: "vscode", to: "git" },
  { from: "mysql", to: "oracle" },
  { from: "mysql", to: "linux" },
  { from: "oracle", to: "linux" },
  { from: "cisco", to: "linux" },
  { from: "cisco", to: "vscode" },
  { from: "tableau", to: "powerbi" },
  { from: "tableau", to: "python" },
  { from: "powerbi", to: "python" },
  { from: "ml", to: "colab" },
  { from: "ml", to: "ai" },
  { from: "ai", to: "colab" },
  { from: "git", to: "linux" },
];

export default function SkillNetwork() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Helper to determine if an edge is highlighted
  const isEdgeHighlighted = (edge: SkillEdge) => {
    if (!hoveredNode) return false;
    return edge.from === hoveredNode || edge.to === hoveredNode;
  };

  // Helper to determine if a node is connected to the hovered node
  const isNodeConnected = (nodeId: string) => {
    if (!hoveredNode) return true; // default state
    if (nodeId === hoveredNode) return true;
    return edges.some(
      (e) =>
        (e.from === hoveredNode && e.to === nodeId) ||
        (e.to === hoveredNode && e.from === nodeId)
    );
  };

  return (
    <div className="relative w-full aspect-square max-w-[550px] mx-auto select-none scale-[0.75] min-[360px]:scale-[0.8] min-[400px]:scale-[0.85] min-[480px]:scale-[0.9] sm:scale-100 transition-transform origin-center">
      
      {/* Decorative Outer Ring */}
      <div className="absolute inset-2 border border-dashed border-neon-cyan/15 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />
      <div className="absolute inset-12 border border-dashed border-neon-blue/10 rounded-full animate-[spin_30s_linear_infinite_reverse] pointer-events-none" />
      
      {/* SVG Canvas for Connections */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Gradients */}
        <defs>
          <linearGradient id="edge-default" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--neon-blue)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--neon-cyan)" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="edge-highlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--neon-blue)" />
            <stop offset="100%" stopColor="var(--neon-cyan)" />
          </linearGradient>
        </defs>

        {/* Draw Edges */}
        {edges.map((edge, idx) => {
          const fromNode = nodes.find((n) => n.id === edge.from);
          const toNode = nodes.find((n) => n.id === edge.to);

          if (!fromNode || !toNode) return null;

          const highlighted = isEdgeHighlighted(edge);
          const faded = hoveredNode && !highlighted;

          return (
            <g key={`edge-${idx}`}>
              {/* Connection Line */}
              <motion.line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={highlighted ? "url(#edge-highlight)" : "url(#edge-default)"}
                strokeWidth={highlighted ? 1.5 : 0.8}
                initial={{ opacity: 0.4 }}
                animate={{
                  opacity: highlighted ? 0.9 : faded ? 0.08 : 0.4,
                  strokeWidth: highlighted ? 1.5 : 0.8,
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Data pulse animation traveling down highlighted edges */}
              {highlighted && (
                <g>
                  {/* Outer Glow */}
                  <motion.circle
                    r="2.2"
                    fill="var(--neon-cyan)"
                    opacity="0.25"
                    initial={{ cx: fromNode.x, cy: fromNode.y }}
                    animate={{
                      cx: [fromNode.x, toNode.x],
                      cy: [fromNode.y, toNode.y],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  {/* Inner Core */}
                  <motion.circle
                    r="0.8"
                    fill="var(--neon-cyan)"
                    initial={{ cx: fromNode.x, cy: fromNode.y }}
                    animate={{
                      cx: [fromNode.x, toNode.x],
                      cy: [fromNode.y, toNode.y],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* HTML Glassmorphism Nodes */}
      {nodes.map((node) => {
        const Icon = node.icon;
        const active = hoveredNode === node.id;
        const connected = isNodeConnected(node.id);
        const faded = hoveredNode && !connected;

        return (
          <div
            key={node.id}
            className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
              active ? "" : node.floatAnim
            }`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
            }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <motion.div
              animate={{
                scale: active ? 1.12 : faded ? 0.85 : 1,
                opacity: faded ? 0.35 : 1,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={
                active
                  ? {
                      borderColor: node.brandColor,
                      boxShadow: `0 0 20px ${node.brandColor}40`,
                      backgroundColor: `${node.brandColor}15`,
                      color: "var(--text-primary)",
                    }
                  : {
                      borderColor: "var(--card-border)",
                    }
              }
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border backdrop-blur-md transition-all duration-300 shadow-lg bg-card-bg/75 text-text-secondary hover:text-text-primary`}
            >
              <div
                className="p-1 rounded transition-colors"
                style={{
                  color: node.brandColor,
                  opacity: active ? 1 : 0.75,
                }}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
              <span className="text-xs font-mono tracking-wider font-semibold whitespace-nowrap">
                {node.name}
              </span>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
