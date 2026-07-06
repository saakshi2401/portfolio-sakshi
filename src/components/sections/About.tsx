"use client";
import React from "react";
import { motion } from "framer-motion";
import StickyNote from "../ui/StickyNote";
import Polaroid from "../ui/Polaroid";
import Doodle from "../ui/Doodle";

// Minimal Profile photo with fallback to a clean hand-drawn outline avatar
const ProfilePhoto = () => (
  <div className="w-full h-full relative bg-[#FAF8F4] flex items-center justify-center">
    <img
      src="/profile.jpg"
      alt="Sakshi Avinash Patil"
      className="w-full h-full object-cover"
      onError={(e) => {
        // Fallback to a minimal, hand-drawn outline sketch avatar
        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none' stroke='%231e1e1e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='50' cy='40' r='18'/%3E%3Cpath d='M20 80c0-12 10-20 30-20s30 8 30 20'/%3E%3C/svg%3E";
      }}
    />
  </div>
);

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6 bg-bg-warm border-b border-black/[0.05]">
      
      {/* Title */}
      <div className="max-w-6xl mx-auto mb-16 text-center md:text-left relative">
        <Doodle type="star" className="absolute top-[-20px] left-[-30px] w-10 h-10 text-accent-pink/60 hidden md:block" />
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-nearblack font-normal">
          A Little Scrapbook of <span className="italic font-bold">My Story</span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Polaroid & Facts (5 cols) */}
        <div className="md:col-span-5 flex flex-col gap-8 items-center">
          
          {/* Polaroid Frame */}
          <Polaroid
            title="Sakshi Avinash Patil"
            subtitle="Full-Stack Developer & AI Enthusiast"
            imageComponent={<ProfilePhoto />}
            rotation={-3}
            tapeColor="bg-accent-pink/40"
            className="w-full max-w-[340px]"
          />

          {/* Quick Facts Sticky Note */}
          <StickyNote color="cream" rotation={2} className="w-full max-w-[340px]" tapeColor="bg-accent-blue/30">
            <span className="font-bold border-b border-black/10 pb-1 block mb-3 text-text-nearblack">
              📋 Quick Facts
            </span>
            <ul className="space-y-2 text-[17px] list-disc list-inside">
              <li>B.Tech CSE Student (WIT Solapur)</li>
              <li>Expected Graduation: 2027</li>
              <li>Current Academic CGPA: 9.2 / 10.0</li>
              <li>Based in Maharashtra, India</li>
              <li>Obsessed with telemetry pipelines &amp; LLMs</li>
              <li>Languages: English (Fluent) &amp; Marathi (Native)</li>
            </ul>
          </StickyNote>
          
        </div>

        {/* Right Column: Lined Paper / Notebook story blocks (7 cols) */}
        <div className="md:col-span-7 space-y-8">
          
          {/* Lined Notebook Sheet */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative bg-[#FFFDF9] border border-black/10 rounded-lg shadow-[4px_16px_32px_rgba(0,0,0,0.04)] p-8 md:p-12 overflow-hidden"
          >
            {/* Lined paper binder holes */}
            <div className="absolute left-4 top-0 bottom-0 flex flex-col justify-around py-4 w-4 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-3.5 h-3.5 rounded-full bg-bg-warm border border-black/15 shadow-inner" />
              ))}
            </div>
            
            {/* Notebook Margin Line */}
            <div className="absolute left-10 top-0 bottom-0 w-[1.5px] bg-red-400/50 pointer-events-none" />

            {/* Story Content */}
            <div className="pl-6 md:pl-8 space-y-6">
              <h3 className="font-serif text-2xl md:text-3xl text-text-nearblack font-semibold">
                Building with Intent
              </h3>
              
              <div className="bg-lined-paper text-text-nearblack/80 text-[16px] leading-[28px] space-y-7 pt-1 font-sans">
                <p>
                  I am a third-year Computer Science and Engineering student at Walchand Institute of Technology. Ever since I compiled my first C program, I fell in love with the sheer agency of writing code. 
                </p>
                <p>
                  My goal isn&apos;t just to write clean functions—it is to build meaningful products that people enjoy using. Over the past few semesters, I have expanded my toolkit from pure frontend scripting to architecting full-stack React and Express systems, integrating telemetry pipelines, and training NLP chatbots.
                </p>
                <p>
                  I believe software engineering requires both technical rigor and creative design thinking. That is why I spend time wireframing layouts, designing schemas, and analyzing user flows to build highly tactile interfaces.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Side-by-Side: Why AI & Why Build */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Why I love AI */}
            <StickyNote color="pink" rotation={-1.5} tapeAngle={4}>
              <h4 className="font-serif font-bold text-lg text-text-nearblack mb-2 not-italic">
                💡 Why I Love AI
              </h4>
              <p className="text-[16px] leading-relaxed">
                It bridges logic and intuition. Building intelligent features allows apps to adapt to the user dynamically, creating highly personalized, conversational experiences.
              </p>
            </StickyNote>

            {/* Why I Build */}
            <StickyNote color="green" rotation={1.5} tapeAngle={-4} tapeColor="bg-accent-yellow/40">
              <h4 className="font-serif font-bold text-lg text-text-nearblack mb-2 not-italic">
                🚀 My Mission
              </h4>
              <p className="text-[16px] leading-relaxed">
                To create digital products that feel premium, perform flawlessly, and address actual pain points—whether that&apos;s managing commerce checkout friction or parsing F1 data.
              </p>
            </StickyNote>
            
          </div>
          
        </div>

      </div>
      
    </section>
  );
}
