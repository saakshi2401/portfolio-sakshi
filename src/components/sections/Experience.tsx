"use client";
import React from "react";
import { Calendar, MapPin, Briefcase } from "lucide-react";
import WashiTape from "../ui/WashiTape";
import Doodle from "../ui/Doodle";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  points: string[];
  color: "pink" | "green" | "blue" | "cream" | "lavender" | "yellow";
  rotation: number;
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      id: "skillcraft",
      role: "Data Science Intern",
      company: "SkillCraft Technology",
      duration: "Mar 2025 - Apr 2025",
      location: "Remote",
      points: [
        "Executed end-to-end data science workflows — data cleaning, exploratory data analysis, and predictive model building — using Python on real-world industry datasets.",
        "Applied statistical methods including correlation analysis and hypothesis testing to surface actionable insights and improve model performance."
      ],
      color: "green",
      rotation: 1.5,
    },
    {
      id: "pehchaan",
      role: "Content Writing Intern",
      company: "Pehchaan The Street School",
      duration: "Feb 2025 - May 2025",
      location: "Remote",
      points: [
        "Authored outreach and awareness content for social impact campaigns, tailoring tone and messaging for diverse audience segments across platforms.",
        "Developed platform-specific digital content strategies that strengthened audience engagement and brand voice consistency."
      ],
      color: "lavender",
      rotation: -1,
    }
  ];

  const tapeColors = {
    pink: "bg-accent-blue/40",
    green: "bg-accent-pink/40",
    blue: "bg-accent-yellow/40",
    cream: "bg-accent-lavender/40",
    lavender: "bg-accent-yellow/40",
    yellow: "bg-accent-pink/40",
  };

  return (
    <section id="experience" className="relative py-24 px-6 bg-bg-warm border-b border-black/[0.05]">
      
      {/* Title */}
      <div className="max-w-4xl mx-auto mb-16 text-center relative">
        <Doodle type="paperclip" className="absolute top-[-30px] left-[20%] w-10 h-16 text-accent-pink/60 hidden md:block" />
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-nearblack font-normal">
          Internship <span className="italic font-bold">Journal</span>
        </h2>
        <p className="font-handwriting text-xl text-text-nearblack/50 mt-2">
          pages from my professional logbook.
        </p>
      </div>

      {/* Scrapbook Timeline */}
      <div className="max-w-3xl mx-auto relative pl-6 md:pl-12 border-l-2 border-dashed border-black/10 space-y-16">
        
        {/* Decorative clip at the top of the timeline */}
        <div className="absolute top-[-20px] left-[-7px] w-3 h-3 rounded-full bg-text-nearblack" />

        {experiences.map((exp) => (
          <div key={exp.id} className="relative">
            
            {/* Timeline Dot Node */}
            <div className="absolute left-[-32px] md:left-[-54px] top-6 flex items-center justify-center w-8 h-8 rounded-full bg-white border-2 border-text-nearblack shadow-sm z-10">
              <Briefcase className="w-4 h-4 text-text-nearblack" />
            </div>

            {/* Notebook Experience Card */}
            <div
              className="relative p-6 pt-10 bg-[#FFFDF9] border border-black/10 rounded-lg shadow-[4px_10px_24px_rgba(0,0,0,0.04)]"
              style={{ transform: `rotate(${exp.rotation}deg)` }}
            >
              {/* Tape pinning the journal entry */}
              <WashiTape
                color={tapeColors[exp.color]}
                className="top-[-12px] left-12 w-28 h-7"
                angle={exp.rotation * -2}
              />
              
              {/* Ring Binder Holes at the left of the card */}
              <div className="absolute left-3 top-0 bottom-0 flex flex-col justify-around py-4 pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full bg-bg-warm border border-black/10 shadow-inner" />
                ))}
              </div>

              {/* Red notebook margin line */}
              <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-red-400/40 pointer-events-none" />

              {/* Content (indented from binder line) */}
              <div className="pl-6 space-y-4">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-2 border-b border-black/[0.06]">
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-text-nearblack leading-tight">
                      {exp.role}
                    </h3>
                    <span className="font-handwriting text-lg text-text-nearblack/60 font-semibold block mt-0.5">
                      @ {exp.company}
                    </span>
                  </div>
                  
                  {/* Meta items */}
                  <div className="flex flex-row md:flex-col items-start gap-3 md:gap-1 text-xs text-text-nearblack/60">
                    <span className="flex items-center gap-1.5 font-sans font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1.5 font-sans font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Journal Bullet Entries */}
                <div className="bg-lined-paper font-sans text-sm text-text-nearblack/85 leading-[28px] space-y-6 pt-1">
                  {exp.points.map((pt, pIdx) => (
                    <p key={pIdx} className="relative pl-4">
                      {/* Lined-paper checkmark */}
                      <span className="absolute left-0 text-accent-pink font-bold">✓</span>
                      {pt}
                    </p>
                  ))}
                </div>

              </div>

            </div>

          </div>
        ))}
        
      </div>

    </section>
  );
}
