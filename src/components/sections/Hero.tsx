"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, MessageSquare } from "lucide-react";
import Doodle from "../ui/Doodle";
import HighlightText from "../ui/HighlightText";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 py-20 text-center overflow-hidden bg-grid-paper border-b border-black/[0.05]">
      
      {/* Decorative Doodles and Stickers */}
      <div className="absolute top-1/4 left-1/12 text-accent-pink opacity-80 hidden md:block">
        <Doodle type="sparkle" className="w-12 h-12" color="#FFD2D7" />
        <span className="font-handwriting text-xs text-text-nearblack/40 block mt-1 rotate-[-5deg]">
          fresh ideas only
        </span>
      </div>
      
      <div className="absolute top-1/3 right-1/10 text-accent-blue opacity-85 hidden md:block">
        <Doodle type="star" className="w-14 h-14" color="#D6E4FF" />
      </div>

      <div className="absolute bottom-1/4 left-1/8 text-accent-green opacity-90 hidden md:block">
        <Doodle type="loop" className="w-20 h-20" color="#D3F3DB" />
        <span className="font-handwriting text-xs text-text-nearblack/40 block -mt-4 translate-x-12 rotate-[12deg]">
          slowing down is key
        </span>
      </div>

      <div className="absolute bottom-1/3 right-1/12 text-accent-yellow opacity-80 hidden md:block">
        <Doodle type="paperclip" className="w-10 h-16" color="#FFF8C5" />
        <span className="font-handwriting text-xs text-text-nearblack/40 block mt-1 rotate-[-10deg]">
          pinned for later
        </span>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        
        {/* Playful Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ duration: 0.5 }}
          className="px-4 py-1.5 bg-accent-yellow border border-black/10 shadow-[2px_4px_0px_rgba(0,0,0,0.05)] rounded-full text-xs font-bold uppercase tracking-wider mb-8 text-text-nearblack rotate-[-1deg]"
        >
          ✨ Welcoming Opportunities for 2027
        </motion.div>

        {/* Big Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-text-nearblack font-normal leading-[1.1] tracking-tight max-w-3xl"
        >
          Hi, I&apos;m <span className="font-bold relative">Sakshi</span>,
          <br className="hidden md:inline" /> I build <HighlightText color="#FFD2D7">AI</HighlightText>,{" "}
          <HighlightText color="#D6E4FF" delay={0.6}>products</HighlightText>,
          <br className="hidden md:inline" /> and ideas people{" "}
          <HighlightText color="#D3F3DB" delay={0.9}>actually enjoy</HighlightText> using.
        </motion.h1>

        {/* Short Bio Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 text-lg md:text-xl text-text-nearblack/70 max-w-xl font-normal leading-relaxed"
        >
          B.Tech CSE student at WIT Solapur. Full-stack developer &amp; data analyst.
          Bridging the gap between robust software engineering and smart AI interfaces.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex flex-wrap gap-4 justify-center items-center"
        >
          {/* Projects Button */}
          <a
            href="#projects"
            className="group relative px-8 py-3.5 bg-text-nearblack hover:bg-black text-bg-warm font-semibold rounded-lg shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            View Projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>

          {/* Let's Talk Button */}
          <a
            href="#contact"
            className="group px-8 py-3.5 bg-white border-2 border-text-nearblack/10 hover:border-text-nearblack text-text-nearblack font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            Let&apos;s Talk
            <MessageSquare className="w-4 h-4" />
          </a>

          {/* Download Resume Button */}
          <a
            href="https://linkedin.com/in/sakshi-patil-24jan"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-6 py-3.5 bg-accent-cream border border-black/5 hover:border-black/20 text-text-nearblack font-medium rounded-lg text-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            LinkedIn
            <Download className="w-3.5 h-3.5" />
          </a>
        </motion.div>
        
      </div>
      
      {/* Hand-drawn arrow pointing down */}
      <div className="absolute bottom-6 flex flex-col items-center">
        <span className="font-handwriting text-xs text-text-nearblack/40 mb-1">flip the page</span>
        <Doodle type="arrow-down" className="w-6 h-6 text-text-nearblack/30" animate={true} />
      </div>
      
    </section>
  );
}
