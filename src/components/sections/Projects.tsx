"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github } from "lucide-react";
import Doodle from "../ui/Doodle";
import { projectsData, ProjectData } from "../../data/projects";

// 1. SVG for Quick Commerce Project
const CommerceIllustration = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full text-blue-900/80 p-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="20" y="20" width="160" height="90" rx="4" fill="#ffffff" strokeWidth="2.5" />
    {/* Cart */}
    <circle cx="80" cy="90" r="6" fill="currentColor" />
    <circle cx="120" cy="90" r="6" fill="currentColor" />
    <path d="M 50 40 L 70 40 L 85 75 L 130 75 L 145 48 L 74 48" />
    {/* Shopping Items */}
    <rect x="90" y="28" width="15" height="15" fill="#FFD2D7" rx="2" />
    <rect x="110" y="25" width="20" height="20" fill="#D3F3DB" rx="2" />
    {/* Lightning flash for quick commerce */}
    <path d="M 160 30 L 150 50 L 165 50 L 155 75" stroke="#FFF8C5" strokeWidth="3" fill="#FFF8C5" />
  </svg>
);

// 2. SVG for AI Chatbot Project
const ChatbotIllustration = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full text-pink-900/80 p-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Chat Bubble Left */}
    <path d="M 20 25 Q 20 10, 45 10 L 95 10 Q 120 10, 120 25 L 120 50 Q 120 65, 95 65 L 45 65 L 25 78 L 30 65 Q 20 65, 20 50 Z" fill="#ffffff" />
    {/* Stars in left bubble representing AI */}
    <path d="M 55 37 L 60 40 L 55 43 L 52 38 Z" fill="#FFD2D7" />
    <path d="M 75 28 L 80 32 L 75 36 L 72 31 Z" fill="#D3F3DB" />
    <line x1="45" y1="28" x2="100" y2="28" stroke="#1E1E1E" strokeWidth="2.5" />
    <line x1="45" y1="42" x2="90" y2="42" stroke="#1E1E1E" strokeWidth="2.5" />

    {/* Chat Bubble Right */}
    <path d="M 180 65 Q 180 50, 155 50 L 105 50 Q 80 50, 80 65 L 80 90 Q 80 105, 105 105 L 155 105 L 175 118 L 170 105 Q 180 105, 180 90 Z" fill="#FFF8C5" />
    <line x1="95" y1="68" x2="160" y2="68" stroke="#1E1E1E" strokeWidth="2.5" />
    <line x1="95" y1="82" x2="145" y2="82" stroke="#1E1E1E" strokeWidth="2.5" />
  </svg>
);

// 3. SVG for F1 Race Strategy Analyzer
const F1Illustration = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full text-emerald-950/80 p-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Race Track */}
    <path d="M 25 50 C 25 15, 175 15, 175 50 C 175 85, 140 105, 100 85 C 60 65, 25 85, 25 50 Z" stroke="#E6E1D7" strokeWidth="12" />
    <path d="M 25 50 C 25 15, 175 15, 175 50 C 175 85, 140 105, 100 85 C 60 65, 25 85, 25 50 Z" stroke="#1E1E1E" strokeWidth="2" strokeDasharray="6,6" />
    {/* Speed Telemetry Line Chart Overlay */}
    <path d="M 30 110 Q 55 90, 80 105 T 130 65 T 180 95" stroke="#FFD2D7" strokeWidth="3" />
    <circle cx="130" cy="65" r="4" fill="#D3F3DB" stroke="#1E1E1E" />
    {/* Tire Icon */}
    <circle cx="160" cy="25" r="12" fill="#1E1E1E" />
    <circle cx="160" cy="25" r="5" fill="#FAF8F4" />
  </svg>
);

// 4. SVG for SQL sales analysis
const SQLIllustration = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full text-amber-950/80 p-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Cylinders */}
    <path d="M 60 30 C 60 20, 140 20, 140 30 C 140 40, 60 40, 60 30" fill="#ffffff" />
    <path d="M 60 30 L 60 55 C 60 65, 140 65, 140 55 L 140 30" fill="#ffffff" />
    <path d="M 60 55 L 60 80 C 60 90, 140 90, 140 80 L 140 55" />
    {/* Concentric rings */}
    <path d="M 60 55 C 60 65, 140 65, 140 55" strokeDasharray="3,3" />
    <path d="M 60 80 C 60 90, 140 90, 140 80" />
    {/* Graph overlay */}
    <path d="M 120 70 L 145 70 L 155 55 L 175 75 L 190 45" stroke="#FFD2D7" strokeWidth="3.5" />
    <circle cx="155" cy="55" r="3" fill="#D3F3DB" stroke="#1E1E1E" />
  </svg>
);

// 5. SVG for Generic/Future Projects
const GenericIllustration = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full text-zinc-700/80 p-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="20" y="20" width="160" height="90" rx="4" fill="#ffffff" strokeWidth="2.5" />
    {/* Code brackets */}
    <path d="M 65 45 L 50 60 L 65 75" />
    <path d="M 135 45 L 150 60 L 135 75" />
    <line x1="107" y1="40" x2="93" y2="80" strokeWidth="2" />
  </svg>
);

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "web" | "ai" | "data">("all");

  const getIllustration = (key: string) => {
    switch (key) {
      case "commerce":
        return <CommerceIllustration />;
      case "chatbot":
        return <ChatbotIllustration />;
      case "f1":
        return <F1Illustration />;
      case "sql":
        return <SQLIllustration />;
      case "generic":
      default:
        return <GenericIllustration />;
    }
  };

  const [projectsList, setProjectsList] = useState<ProjectData[]>(projectsData);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjectsList(data);
        }
      })
      .catch((err) => console.error("Error loading projects:", err));
  }, []);

  const filteredProjects = projectsList.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="projects" className="relative py-24 px-6 bg-grid-paper border-b border-black/[0.05]">
      
      {/* Title */}
      <div className="max-w-6xl mx-auto mb-12 relative">
        <Doodle type="loop" className="absolute right-4 top-[-20px] w-14 h-14 text-accent-blue/40 hidden md:block" />
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-nearblack font-normal">
          Selected <span className="font-bold relative">Projects</span> &amp; Case Studies
        </h2>
        <p className="font-handwriting text-xl text-text-nearblack/50 mt-2">
          tap any card to view its codebase on GitHub.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-6xl mx-auto mb-12 flex flex-wrap gap-3">
        {(["all", "web", "ai", "data"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold border border-black/10 transition-all duration-200 cursor-pointer ${
              filter === tab
                ? "bg-text-nearblack text-bg-warm shadow-md -translate-y-0.5"
                : "bg-white text-text-nearblack hover:bg-black/5"
            }`}
          >
            {tab === "all" && "✨ All Projects"}
            {tab === "web" && "💻 Full-Stack (MERN)"}
            {tab === "ai" && "🧠 AI / NLP"}
            {tab === "data" && "📊 Data & Analytics"}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.a
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col h-full rounded-2xl border border-black/10 overflow-hidden shadow-[4px_8px_20px_rgba(0,0,0,0.04)] hover:shadow-[6px_12px_28px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer select-none group ${project.color}`}
            >
              {/* Card Header Illustration */}
              <div className="bg-[#FAF8F4]/80 p-4 border-b border-black/[0.08] aspect-video flex items-center justify-center relative overflow-hidden">
                {getIllustration(project.illustrationKey)}
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-white border border-black/10 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {project.categoryLabel}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-text-nearblack mb-3">
                    {project.title}
                  </h3>
                  
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-white/70 border border-black/[0.06] rounded-md text-xs font-medium text-text-nearblack/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Problem & Solution */}
                  <div className="space-y-4 text-sm text-text-nearblack/95">
                    <div>
                      <span className="font-bold uppercase text-[10px] tracking-wider text-black/50 block mb-0.5">
                        ❌ The Challenge
                      </span>
                      <p className="leading-relaxed font-sans">{project.problem}</p>
                    </div>
                    
                    <div>
                      <span className="font-bold uppercase text-[10px] tracking-wider text-black/50 block mb-0.5">
                        ✅ The Build
                      </span>
                      <p className="leading-relaxed font-sans">{project.solution}</p>
                    </div>
                  </div>

                  {/* Key achievements / Features list */}
                  <div className="mt-5 pt-4 border-t border-black/[0.05]">
                    <span className="font-bold uppercase text-[10px] tracking-wider text-black/50 block mb-2">
                      🛠  Key Implementations
                    </span>
                    <ul className="space-y-1.5 text-xs text-text-nearblack/90">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-1.5">
                          <span className="text-black/60 mt-0.5">▪</span>
                          <span className="leading-relaxed font-sans">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card footer action label */}
                <div className="mt-8 pt-4 border-t border-black/[0.08] flex items-center justify-between text-xs font-semibold text-text-nearblack/80 group-hover:text-black transition-colors">
                  <span className="flex items-center gap-1.5">
                    <Github className="w-4 h-4" />
                    Open Repository
                  </span>
                  <span className="font-handwriting text-xs text-text-nearblack/40 rotate-[3deg]">
                    slide {idx + 1} &rarr;
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>

    </section>
  );
}
