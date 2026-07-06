"use client";
import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Compass, Terminal, Star } from "lucide-react";
import StickyNote from "../ui/StickyNote";
import Polaroid from "../ui/Polaroid";
import Doodle from "../ui/Doodle";

// Custom SVG to represent the Bookshelf
const BookIllustration = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-amber-950/80 p-2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    {/* Shelf line */}
    <line x1="10" y1="85" x2="90" y2="85" />
    
    {/* Book 1 */}
    <rect x="25" y="25" width="14" height="60" fill="#FFD2D7" rx="1" />
    <line x1="32" y1="35" x2="32" y2="75" stroke="#1E1E1E" strokeWidth="1.5" strokeDasharray="3,3" />

    {/* Book 2 */}
    <rect x="42" y="15" width="16" height="70" fill="#D6E4FF" rx="1" />
    <line x1="50" y1="25" x2="50" y2="75" stroke="#1E1E1E" strokeWidth="2" />

    {/* Book 3 (Leaning) */}
    <g transform="rotate(12 65 50)">
      <rect x="58" y="20" width="15" height="65" fill="#D3F3DB" rx="1" />
      <line x1="65" y1="30" x2="65" y2="75" stroke="#1E1E1E" strokeWidth="1.5" />
    </g>
  </svg>
);

// Custom SVG to represent AI Node networks
const AINetworkIllustration = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-blue-950/80 p-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Connections */}
    <line x1="50" y1="20" x2="25" y2="50" stroke="#FFD2D7" strokeWidth="2.5" />
    <line x1="50" y1="20" x2="75" y2="50" stroke="#D3F3DB" strokeWidth="2.5" />
    <line x1="25" y1="50" x2="50" y2="80" />
    <line x1="75" y1="50" x2="50" y2="80" />
    <line x1="25" y1="50" x2="75" y2="50" strokeDasharray="2,2" />
    
    {/* Node circles */}
    <circle cx="50" cy="20" r="8" fill="#FFF4E3" />
    <circle cx="25" cy="50" r="8" fill="#FFD2D7" />
    <circle cx="75" cy="50" r="8" fill="#D6E4FF" />
    <circle cx="50" cy="80" r="8" fill="#D3F3DB" />
    
    {/* Sparkle details inside nodes */}
    <path d="M 50 18 L 50 22 M 48 20 L 52 20" strokeWidth="1" />
  </svg>
);

export default function Playground() {
  return (
    <section id="playground" className="relative py-24 px-6 bg-grid-paper border-b border-black/[0.05]">
      
      {/* Title */}
      <div className="max-w-6xl mx-auto mb-16 text-center md:text-left relative">
        <Doodle type="loop" className="absolute top-[-30px] right-[25%] w-14 h-14 text-accent-pink/40 hidden md:block" />
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-nearblack font-normal">
          The Developer&apos;s <span className="italic font-bold">Playground</span>
        </h2>
        <p className="font-handwriting text-xl text-text-nearblack/50 mt-2">
          ideas, rabbit holes, and side quests.
        </p>
      </div>

      {/* Grid Scrapbook wall */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        
        {/* Column 1: Bookshelf Polaroid */}
        <div className="flex flex-col gap-6 items-center">
          <Polaroid
            title="Current Bookshelf"
            subtitle="reading for system designs"
            imageComponent={<BookIllustration />}
            rotation={-2}
            tapeColor="bg-accent-blue/30"
            className="w-full max-w-[320px]"
          />

          <StickyNote color="cream" rotation={1} className="w-full max-w-[320px]">
            <span className="font-bold flex items-center gap-1.5 border-b border-black/10 pb-1 mb-2 text-text-nearblack font-sans text-sm">
              <BookOpen className="w-4 h-4 text-accent-pink" />
              On the Desk
            </span>
            <ul className="space-y-2 text-base list-disc list-inside">
              <li>Designing Data-Intensive Applications &bull; Martin Kleppmann</li>
              <li>Patterns of Enterprise Application Architecture</li>
            </ul>
          </StickyNote>
        </div>

        {/* Column 2: AI Lab Polaroid */}
        <div className="flex flex-col gap-6 items-center">
          <Polaroid
            title="AI Lab &amp; Agents"
            subtitle="fine-tuning &amp; orchestration"
            imageComponent={<AINetworkIllustration />}
            rotation={2}
            tapeColor="bg-accent-pink/30"
            className="w-full max-w-[320px]"
          />

          <StickyNote color="pink" rotation={-1.5} className="w-full max-w-[320px]">
            <span className="font-bold flex items-center gap-1.5 border-b border-black/10 pb-1 mb-2 text-text-nearblack font-sans text-sm">
              <Terminal className="w-4 h-4 text-accent-blue" />
              Model Sandbox
            </span>
            <p className="text-base leading-relaxed">
              Playing around with prompt flow libraries and local weights using Ollama. Building single-purpose LLM routers that categorize queries before forwarding to APIs.
            </p>
          </StickyNote>
        </div>

        {/* Column 3: Curiosities notebook sheet */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-white border border-black/10 rounded-lg shadow-[3px_9px_20px_rgba(0,0,0,0.04)] p-6 overflow-hidden md:col-span-2 lg:col-span-1"
          style={{ rotate: -0.5 }}
        >
          {/* Notebook Spiral header */}
          <div className="absolute top-0 left-0 right-0 h-4 bg-accent-pink/20 flex justify-around px-4 border-b border-black/5 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="w-2.5 h-6 bg-[#FAF8F4] border border-black/10 rounded-full translate-y-[-12px]" />
            ))}
          </div>

          <div className="pt-6 space-y-4">
            <h3 className="font-serif text-lg font-bold text-text-nearblack flex items-center gap-2">
              <Compass className="w-5 h-5 text-accent-green" />
              Rabbit Holes &bull; Exploring Now
            </h3>

            <div className="bg-lined-paper font-sans text-sm text-text-nearblack/85 leading-[28px] space-y-6 pt-1">
              <div>
                <span className="font-bold text-xs uppercase tracking-widest text-accent-pink block mb-0.5">
                  01 / WebGL Shader Art
                </span>
                <p>Learning raw canvas transformations to build organic liquid background blobs that ripple with mouse hover offsets.</p>
              </div>

              <div>
                <span className="font-bold text-xs uppercase tracking-widest text-accent-blue block mb-0.5">
                  02 / F1 Race Analytics
                </span>
                <p>Digging into FastF1 telemetry arrays to compare telemetry lines of Leclerc and Hamilton in qualifying laps.</p>
              </div>

              <div>
                <span className="font-bold text-xs uppercase tracking-widest text-accent-green block mb-0.5">
                  03 / Prompt Engineering
                </span>
                <p>Documenting structured prompt patterns (chain-of-thought, few-shot prompt injection) for production chatbots.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

    </section>
  );
}
