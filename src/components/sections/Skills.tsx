"use client";
import React from "react";
import { motion } from "framer-motion";
import Doodle from "../ui/Doodle";

interface SkillCategory {
  title: string;
  skills: string[];
  color: "pink" | "green" | "blue" | "cream" | "lavender" | "yellow";
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Languages",
      skills: ["JavaScript", "Python", "HTML5", "CSS3", "C"],
      color: "pink",
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
      color: "green",
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL"],
      color: "blue",
    },
    {
      title: "Data & Analytics",
      skills: ["Power BI", "Pandas", "Matplotlib", "FastF1"],
      color: "yellow",
    },
    {
      title: "Tools & Design",
      skills: ["Git", "GitHub", "Figma", "VS Code"],
      color: "lavender",
    },
  ];

  // Helper maps for style tags
  const pastelColorClasses = {
    pink: "bg-accent-pink/40 hover:bg-accent-pink border-accent-pink text-pink-950",
    green: "bg-accent-green/40 hover:bg-accent-green border-accent-green text-green-950",
    blue: "bg-accent-blue/40 hover:bg-accent-blue border-accent-blue text-blue-950",
    yellow: "bg-accent-yellow/40 hover:bg-accent-yellow border-accent-yellow text-yellow-950",
    lavender: "bg-accent-lavender/40 hover:bg-accent-lavender border-accent-lavender text-purple-950",
    cream: "bg-accent-cream/40 hover:bg-accent-cream border-accent-cream text-amber-950",
  };

  const cardBorderColors = {
    pink: "border-l-accent-pink",
    green: "border-l-accent-green",
    blue: "border-l-accent-blue",
    yellow: "border-l-accent-yellow",
    lavender: "border-l-accent-lavender",
    cream: "border-l-accent-cream",
  };

  return (
    <section id="skills" className="relative py-24 px-6 bg-grid-paper border-b border-black/[0.05]">
      
      {/* Title */}
      <div className="max-w-6xl mx-auto mb-16 text-center md:text-left relative">
        <Doodle type="sparkle" className="absolute top-[-10px] left-[-35px] w-8 h-8 text-accent-yellow" />
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-nearblack font-normal">
          My Technical <span className="font-bold relative">Toolbox</span>
        </h2>
        <p className="font-handwriting text-xl text-text-nearblack/50 mt-2">
          things I can click, build, and deploy.
        </p>
      </div>

      {/* Grid of categories */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((cat, catIdx) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            key={cat.title}
            className={`p-6 bg-white border border-black/10 border-l-4 ${cardBorderColors[cat.color]} shadow-[2px_6px_16px_rgba(0,0,0,0.03)] rounded-lg`}
          >
            {/* Category title */}
            <h3 className="font-serif text-xl font-bold text-text-nearblack mb-6 flex items-center justify-between border-b border-black/[0.04] pb-2">
              {cat.title}
              <span className="text-[10px] uppercase font-bold text-black/40 tracking-wider">
                section {catIdx + 1}
              </span>
            </h3>

            {/* Tag Cloud */}
            <div className="flex flex-wrap gap-2.5">
              {cat.skills.map((skill, sIdx) => {
                // Generate a pseudo-random rotation angle based on skill name
                const angle = (skill.length % 5) - 2; 
                return (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.08, rotate: angle + 2 }}
                    style={{ rotate: angle }}
                    className={`px-4 py-2 border rounded-full text-xs font-semibold cursor-default transition-colors duration-200 select-none shadow-[1px_2px_4px_rgba(0,0,0,0.02)] ${
                      pastelColorClasses[cat.color]
                    }`}
                  >
                    {skill}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Dynamic decorative note card inside the skills grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-6 bg-accent-cream/40 border-2 border-dashed border-black/10 shadow-sm rounded-lg flex flex-col justify-center items-center text-center relative overflow-hidden"
          style={{ rotate: 1 }}
        >
          <div className="absolute top-1 right-2 font-handwriting text-xs text-text-nearblack/30">
            doodle
          </div>
          <Doodle type="star" className="w-12 h-12 text-accent-pink/80 mb-3" />
          <h4 className="font-serif font-bold text-lg text-text-nearblack mb-1">
            Always Learning
          </h4>
          <p className="font-handwriting text-base text-text-nearblack/60 max-w-[200px]">
            Currently going down AI agents and LLM orchestration rabbit holes!
          </p>
        </motion.div>
      </div>

    </section>
  );
}
