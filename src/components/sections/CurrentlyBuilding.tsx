"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Flame, GitFork } from "lucide-react";
import WashiTape from "../ui/WashiTape";
import Doodle from "../ui/Doodle";
import LorelyBlueprintModal from "../notebook/LorelyBlueprintModal";

export default function CurrentlyBuilding() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative py-24 px-6 bg-bg-warm border-b border-black/[0.05] overflow-hidden">
      
      {/* Decorative BG element */}
      <div className="absolute top-1/2 left-[-50px] w-64 h-64 bg-accent-pink/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        
        {/* Handwritten Label */}
        <div className="absolute right-4 top-[-25px] rotate-[10deg] font-handwriting text-accent-pink text-lg font-bold flex items-center gap-1 select-none">
          <Flame className="w-5 h-5 animate-pulse" />
          deep build mode!
        </div>

        {/* Title */}
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-black/40 block mb-1">
            Now Active
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-text-nearblack font-normal">
            Currently <span className="italic font-bold">Building</span>
          </h2>
        </div>

        {/* Pinned Sticky Board Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-accent-yellow p-8 md:p-12 rounded-lg border border-black/10 shadow-[4px_16px_36px_rgba(0,0,0,0.08)] flex flex-col md:flex-row gap-8 items-start hover-wiggle"
          style={{ rotate: -0.5 }}
        >
          {/* Tape on top */}
          <WashiTape color="bg-accent-pink/40" className="top-[-15px] left-1/3 w-32 h-8" angle={-2} />
          <WashiTape color="bg-accent-blue/40" className="top-[-10px] right-1/4 w-28 h-7" angle={3} />

          {/* Left Block: Description */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-white rounded-md shadow-sm border border-black/[0.04]">
                <Sparkles className="w-5 h-5 text-accent-pink" />
              </span>
              <span className="font-bold font-sans text-xs uppercase tracking-wider text-text-nearblack/60">
                Core Startup Side Quest
              </span>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl font-bold text-text-nearblack leading-tight">
              Lorely &bull; Learning Engine for Nerds
            </h3>

            <p className="font-sans text-text-nearblack/80 leading-relaxed text-sm md:text-base">
              Lorely is a production-level website and application engineered for people who love to learn anything deeply. Think of it as a creative combination of <strong>Duolingo</strong>, <strong>Obsidian</strong>, and digital notes. It auto-generates custom curriculums for your favorite niche topics, visualizes the connections between subjects, and graphs mindmaps of your learning path.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Next.js", "MongoDB", "TypeScript", "Tailwind CSS", "React Flow", "Gemini AI"].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-white/70 border border-black/[0.05] rounded-full text-xs font-semibold">
                  {tech}
                </span>
              ))}
            </div>

            {/* View Spec Sheet trigger button */}
            <button
              onClick={() => setModalOpen(true)}
              className="mt-6 px-6 py-2.5 bg-text-nearblack hover:bg-black text-bg-warm font-semibold text-xs uppercase tracking-wider rounded-lg shadow-sm hover:shadow transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer w-fit"
            >
              <span>View Product Blueprint</span>
              <GitFork className="w-4 h-4" />
            </button>

            {/* Simulated Live indicator */}
            <div className="flex items-center gap-2 text-xs font-semibold text-text-nearblack/60 pt-4 font-sans">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Architecting relational node mappings &bull; Active development
            </div>
          </div>

          {/* Right Block: Scrapbook Sketch */}
          <div className="w-full md:w-72 bg-white p-4 border border-black/10 shadow-sm rounded-md flex flex-col items-center relative rotate-[2deg] hover:rotate-[0deg] transition-transform duration-300">
            
            {/* Hand-drawn graph visual */}
            <div className="w-full aspect-video bg-[#FFFDF9] border border-black/5 rounded-xs p-2 flex flex-col justify-between overflow-hidden relative">
              <span className="text-[9px] font-bold text-black/30 font-sans">OBSIDIAN MINDMAP LINKAGE</span>
              
              <svg viewBox="0 0 100 50" className="w-full h-full text-text-nearblack/60">
                {/* Connection lines */}
                <line x1="30" y1="15" x2="50" y2="25" stroke="#FFD2D7" strokeWidth="1.5" />
                <line x1="70" y1="15" x2="50" y2="25" stroke="#D3F3DB" strokeWidth="1.5" />
                <line x1="50" y1="25" x2="40" y2="40" stroke="#D6E4FF" strokeWidth="1.5" />
                <line x1="50" y1="25" x2="60" y2="40" stroke="#FFF8C5" strokeWidth="1.5" />
                <line x1="30" y1="15" x2="70" y2="15" stroke="#E6E1D7" strokeWidth="1" strokeDasharray="2,2" />
                
                {/* Nodes */}
                <circle cx="30" cy="15" r="3.5" fill="#FFD2D7" stroke="#1E1E1E" strokeWidth="1" />
                <circle cx="70" cy="15" r="3.5" fill="#D3F3DB" stroke="#1E1E1E" strokeWidth="1" />
                <circle cx="50" cy="25" r="5" fill="#1E1E1E" />
                <circle cx="40" cy="40" r="3.5" fill="#D6E4FF" stroke="#1E1E1E" strokeWidth="1" />
                <circle cx="60" cy="40" r="3.5" fill="#FFF8C5" stroke="#1E1E1E" strokeWidth="1" />
              </svg>
              
              <div className="flex justify-between text-[7px] font-sans text-black/40">
                <span>Duolingo paths</span>
                <span className="text-accent-pink font-bold">TOPICS</span>
                <span>Obsidian maps</span>
              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="font-serif text-sm font-bold text-text-nearblack block">
                Personalized Graph Nodes
              </span>
              <span className="font-handwriting text-xs text-text-nearblack/50 block mt-1">
                mapping curriculums dynamically
              </span>
            </div>

            {/* Little doodle decoration */}
            <Doodle type="star" className="absolute bottom-[-10px] right-[-10px] w-6 h-6 text-accent-pink" />
          </div>

        </motion.div>

      </div>

      {/* Blueprint Spec Modal */}
      <LorelyBlueprintModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      
    </section>
  );
}
