"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, BookOpen, Compass, Trophy, BrainCircuit, Heart, ChevronRight, HelpCircle } from "lucide-react";
import Doodle from "../ui/Doodle";
import HighlightText from "../ui/HighlightText";

interface LorelyBlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LorelyBlueprintModal({ isOpen, onClose }: LorelyBlueprintModalProps) {
  const [activeTab, setActiveTab] = useState<"spec" | "quiz" | "mindmap" | "gamification">("spec");
  
  // Quiz states
  const [quizStep, setQuizStep] = useState(1);
  const [quizScore, setQuizScore] = useState<string[]>([]);
  const [generatedPath, setGeneratedPath] = useState<string[]>([]);

  // Reset quiz
  const resetQuiz = () => {
    setQuizStep(1);
    setQuizScore([]);
    setGeneratedPath([]);
  };

  const handleQuizAnswer = (answer: string, path: string[]) => {
    setQuizScore([...quizScore, answer]);
    if (quizStep === 3) {
      setGeneratedPath(path);
      setQuizStep(4);
    } else {
      setQuizStep(quizStep + 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -0.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-[#FFFDF9] border border-black/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            
            {/* Lined Notebook Binder Rings (Left edge for desktop, top for mobile) */}
            <div className="absolute left-0 top-0 bottom-0 w-6 bg-accent-blue/10 flex flex-col justify-around py-8 border-r border-black/5 pointer-events-none z-10 hidden md:flex">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-3.5 h-6 bg-[#FAF8F4] border border-black/10 rounded-full translate-x-[-7px]" />
              ))}
            </div>

            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 bg-[#FAF8F4] border-b md:border-b-0 md:border-r border-black/[0.06] p-6 pt-12 flex flex-col justify-between shrink-0 pl-10">
              <div className="space-y-6">
                <div>
                  <span className="font-handwriting text-accent-pink text-sm font-bold block mb-1">
                    📖 Blueprint Spec
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-text-nearblack select-none tracking-tight">
                    Lorely.
                  </h3>
                  <p className="font-handwriting text-xs text-text-nearblack/45 tracking-wide mt-1">
                    &ldquo;Build your lore.&rdquo;
                  </p>
                </div>

                {/* Sidebar Navigation Links */}
                <nav className="flex flex-col gap-2">
                  <button
                    onClick={() => setActiveTab("spec")}
                    className={`w-full text-left px-3 py-2 rounded-md font-sans text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
                      activeTab === "spec"
                        ? "bg-accent-pink/20 text-text-nearblack"
                        : "hover:bg-black/5 text-text-nearblack/60"
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    Product Spec
                  </button>
                  
                  <button
                    onClick={() => setActiveTab("quiz")}
                    className={`w-full text-left px-3 py-2 rounded-md font-sans text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
                      activeTab === "quiz"
                        ? "bg-accent-blue/20 text-text-nearblack"
                        : "hover:bg-black/5 text-text-nearblack/60"
                    }`}
                  >
                    <HelpCircle className="w-4 h-4" />
                    Onboarding Quiz
                  </button>

                  <button
                    onClick={() => setActiveTab("mindmap")}
                    className={`w-full text-left px-3 py-2 rounded-md font-sans text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
                      activeTab === "mindmap"
                        ? "bg-accent-green/20 text-text-nearblack"
                        : "hover:bg-black/5 text-text-nearblack/60"
                    }`}
                  >
                    <BrainCircuit className="w-4 h-4" />
                    Interactive Map
                  </button>

                  <button
                    onClick={() => setActiveTab("gamification")}
                    className={`w-full text-left px-3 py-2 rounded-md font-sans text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
                      activeTab === "gamification"
                        ? "bg-accent-yellow text-text-nearblack"
                        : "hover:bg-black/5 text-text-nearblack/60"
                    }`}
                  >
                    <Trophy className="w-4 h-4" />
                    Lumi &amp; Systems
                  </button>
                </nav>
              </div>

              {/* Close Button Mobile */}
              <button
                onClick={onClose}
                className="mt-8 text-xs font-bold uppercase tracking-wider text-text-nearblack/40 hover:text-black transition-colors cursor-pointer"
              >
                Close Spec &times;
              </button>
            </div>

            {/* Main Notebook Sheets Content */}
            <div className="flex-1 p-6 md:p-10 pt-12 overflow-y-auto max-h-[80vh] md:max-h-none flex flex-col justify-between">
              
              {/* Close button Desktop */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-black/5 text-text-nearblack/45 hover:text-black transition-colors cursor-pointer z-20"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex-1">
                {/* 1. PRODUCT SPEC TAB */}
                {activeTab === "spec" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-black/10 pb-4">
                      <span className="px-2 py-0.5 bg-accent-pink/30 border border-black/10 rounded-full text-[10px] font-bold uppercase tracking-wide">
                        Core Philosophy
                      </span>
                      <h2 className="font-serif text-3xl font-bold text-text-nearblack mt-2">
                        Product Vision &amp; Concept
                      </h2>
                    </div>

                    <div className="space-y-4 text-sm text-text-nearblack/90 leading-relaxed font-sans">
                      <p>
                        Lorely is an AI-powered curiosity platform that helps users discover niche interests, explore intellectual rabbit holes, and systematically build expertise through personalized learning paths.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="bg-[#FAF8F4] p-4 border border-black/5 rounded">
                          <span className="font-bold text-[10px] uppercase text-red-500 tracking-wider block mb-1">
                            ❌ What Lorely Is Not
                          </span>
                          <ul className="space-y-1 text-xs">
                            <li>&bull; Not a course platform (no tedious lectures)</li>
                            <li>&bull; Not a productivity app (no calendars/tasks)</li>
                          </ul>
                        </div>
                        <div className="bg-[#FAF8F4] p-4 border border-black/5 rounded">
                          <span className="font-bold text-[10px] uppercase text-emerald-500 tracking-wider block mb-1">
                            ✅ What Lorely Is
                          </span>
                          <ul className="space-y-1 text-xs">
                            <li>&bull; A curiosity journal &amp; explorer</li>
                            <li>&bull; Visual connected mind maps (React Flow)</li>
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-black/[0.05]">
                        <h4 className="font-serif text-lg font-bold text-text-nearblack mb-2">
                          Core Philosophy
                        </h4>
                        <div className="bg-accent-cream/80 p-4 border border-black/10 rounded-lg relative overflow-hidden">
                          <blockquote className="font-handwriting text-lg leading-relaxed text-text-nearblack/80">
                            &ldquo;Do not ask a user to &lsquo;Complete this course&rsquo;. Ask them &lsquo;Here is something fascinating. Let&rsquo;s see how deep it goes.&rsquo;&rdquo;
                          </blockquote>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. ONBOARDING QUIZ TAB */}
                {activeTab === "quiz" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-black/10 pb-4">
                      <span className="px-2 py-0.5 bg-accent-blue/30 border border-black/10 rounded-full text-[10px] font-bold uppercase tracking-wide">
                        Lumi&apos;s Lab
                      </span>
                      <h2 className="font-serif text-3xl font-bold text-text-nearblack mt-2">
                        Discovery Quiz Simulator
                      </h2>
                    </div>

                    {/* Chat simulation container */}
                    <div className="bg-[#FAF8F4] border border-black/10 rounded-xl p-6 min-h-[280px] flex flex-col justify-between">
                      {/* Lumi greeting */}
                      {quizStep === 1 && (
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl shrink-0">🦉</span>
                            <div className="bg-white border border-black/10 p-3.5 rounded-2xl rounded-tl-xs text-sm text-text-nearblack/90">
                              <span className="font-serif font-bold text-xs uppercase block text-accent-pink mb-1">LUMI (Your companion)</span>
                              Hello there, curious mind! I&apos;m Lumi. Let&apos;s find out what rabbit holes keep you up at night. First question: **Which documentary is most likely on your watchlist?**
                            </div>
                          </div>
                          
                          <div className="space-y-2 pl-10 pt-2">
                            {[
                              { label: "The Hidden Mathematics of Nature", path: ["Fractals", "Chaos Theory", "Turing Patterns"] },
                              { label: "The Rise of Hacker Culture and Unix", path: ["Operating Systems", "Lisp", "Cybernetics"] },
                              { label: "Decoding Cognitive Biases & Mind Hacks", path: ["Psychology", "Behavioral Economics", "Nudge Theory"] }
                            ].map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => handleQuizAnswer(opt.label, opt.path)}
                                className="w-full text-left p-3 bg-white hover:bg-accent-blue/15 border border-black/10 hover:border-accent-blue/40 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-between group"
                              >
                                {opt.label}
                                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {quizStep === 2 && (
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl shrink-0">🦉</span>
                            <div className="bg-white border border-black/10 p-3.5 rounded-2xl rounded-tl-xs text-sm text-text-nearblack/90">
                              <span className="font-serif font-bold text-xs uppercase block text-accent-pink mb-1">LUMI</span>
                              Ooh, fascinating choices! Let&apos;s narrow it down. **Which bookstore section is your absolute first destination?**
                            </div>
                          </div>
                          
                          <div className="space-y-2 pl-10 pt-2">
                            {[
                              { label: "Computational Complexity & AI Algorithms", path: ["Neural Nets", "Information Theory", "Turing Machines"] },
                              { label: "Psychological Game Theory & Human Choices", path: ["Nash Equilibrium", "Mechanism Design", "Biases"] },
                              { label: "Niche Historical Side Quests & Anarchy", path: ["Historiography", "Secret Societies", "Hacker History"] }
                            ].map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => handleQuizAnswer(opt.label, opt.path)}
                                className="w-full text-left p-3 bg-white hover:bg-accent-blue/15 border border-black/10 hover:border-accent-blue/40 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-between group"
                              >
                                {opt.label}
                                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {quizStep === 3 && (
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl shrink-0">🦉</span>
                            <div className="bg-white border border-black/10 p-3.5 rounded-2xl rounded-tl-xs text-sm text-text-nearblack/90">
                              <span className="font-serif font-bold text-xs uppercase block text-accent-pink mb-1">LUMI</span>
                              Understood! Last one: **Which YouTube rabbit hole keeps you awake at 2:00 AM?**
                            </div>
                          </div>
                          
                          <div className="space-y-2 pl-10 pt-2">
                            {[
                              { label: "Telemetry & Race Strategy of F1 Teams", path: ["F1 Physics", "FastF1 Telemetry", "Lap-time Optimization"] },
                              { label: "The Philosophy of Simulation Theory", path: ["Epistemology", "Simulation Hypothesis", "Quantum Mechanics"] },
                              { label: "Hacking operating systems from scratch", path: ["Assembler", "Linux Kernel", "Memory Allocation"] }
                            ].map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => handleQuizAnswer(opt.label, opt.path)}
                                className="w-full text-left p-3 bg-white hover:bg-accent-blue/15 border border-black/10 hover:border-accent-blue/40 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-between group"
                              >
                                {opt.label}
                                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {quizStep === 4 && (
                        <div className="space-y-4 text-center">
                          <span className="text-4xl">✨</span>
                          <h4 className="font-serif text-xl font-bold text-text-nearblack">
                            Lore Path Successfully Generated!
                          </h4>
                          <p className="text-xs text-text-nearblack/60 max-w-sm mx-auto">
                            Lumi analyzed your curiosity signals and custom-generated this personalized path:
                          </p>

                          <div className="flex flex-col items-center justify-center gap-2 pt-2">
                            {generatedPath.map((node, index) => (
                              <React.Fragment key={node}>
                                <div className="px-4 py-2 bg-white border border-black/10 rounded-lg text-xs font-bold shadow-xs">
                                  {node}
                                </div>
                                {index < generatedPath.length - 1 && (
                                  <div className="h-4 w-0.5 bg-black/20" />
                                )}
                              </React.Fragment>
                            ))}
                          </div>

                          <button
                            onClick={resetQuiz}
                            className="mt-6 px-4 py-2 bg-text-nearblack hover:bg-black text-bg-warm text-xs font-bold rounded-lg cursor-pointer"
                          >
                            Restart Quiz
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* 3. INTERACTIVE MINDMAP TAB */}
                {activeTab === "mindmap" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-black/10 pb-4">
                      <span className="px-2 py-0.5 bg-accent-green/30 border border-black/10 rounded-full text-[10px] font-bold uppercase tracking-wide">
                        Visualizing Lore
                      </span>
                      <h2 className="font-serif text-3xl font-bold text-text-nearblack mt-2">
                        Interactive Subject Map
                      </h2>
                    </div>

                    <div className="space-y-4">
                      <p className="text-sm text-text-nearblack/80 font-sans leading-relaxed">
                        In the MVP, Lorely displays visual nodes of your custom paths using **React Flow**. Hover over a node to see its child connections!
                      </p>

                      {/* Mindmap Sketch Component */}
                      <div className="relative w-full aspect-video bg-[#FFFDF9] border border-black/10 rounded-xl p-4 flex flex-col justify-between overflow-hidden shadow-inner">
                        <div className="absolute inset-0 bg-dot-grid opacity-20" />
                        
                        <div className="flex justify-between items-center relative z-10">
                          <span className="text-[10px] font-bold text-black/30 font-sans">LORELY MIND MAP CONTROLS</span>
                          <span className="text-[10px] font-semibold text-accent-green bg-accent-green/10 border border-accent-green/20 px-2 py-0.5 rounded-full">Active</span>
                        </div>

                        {/* Interactive Graph SVG */}
                        <svg viewBox="0 0 200 100" className="w-full h-full relative z-10">
                          {/* Connection Lines */}
                          <line x1="100" y1="50" x2="50" y2="30" stroke="#1E1E1E" strokeWidth="1.5" />
                          <line x1="100" y1="50" x2="150" y2="30" stroke="#1E1E1E" strokeWidth="1.5" />
                          <line x1="100" y1="50" x2="100" y2="80" stroke="#1E1E1E" strokeWidth="1.5" />
                          
                          <line x1="50" y1="30" x2="25" y2="15" stroke="#E6E1D7" strokeWidth="1" strokeDasharray="2,2" />
                          <line x1="50" y1="30" x2="75" y2="15" stroke="#E6E1D7" strokeWidth="1" strokeDasharray="2,2" />
                          
                          {/* Nodes */}
                          <g className="cursor-pointer group">
                            <circle cx="100" cy="50" r="8" fill="#1E1E1E" />
                            <text x="100" y="65" textAnchor="middle" className="text-[7px] font-bold fill-black font-sans">Psychology</text>
                          </g>

                          <g className="cursor-pointer group">
                            <circle cx="50" cy="30" r="6" fill="#FFD2D7" stroke="#1E1E1E" strokeWidth="1" />
                            <text x="50" y="42" textAnchor="middle" className="text-[6px] font-bold fill-black font-sans">Cognitive Biases</text>
                          </g>

                          <g className="cursor-pointer group">
                            <circle cx="150" cy="30" r="6" fill="#D3F3DB" stroke="#1E1E1E" strokeWidth="1" />
                            <text x="150" y="42" textAnchor="middle" className="text-[6px] font-bold fill-black font-sans">Behavioral Econ</text>
                          </g>

                          <g className="cursor-pointer group">
                            <circle cx="100" cy="80" r="6" fill="#D6E4FF" stroke="#1E1E1E" strokeWidth="1" />
                            <text x="100" y="92" textAnchor="middle" className="text-[6px] font-bold fill-black font-sans">Persuasion</text>
                          </g>
                        </svg>

                        <div className="flex justify-between items-center relative z-10 text-[9px] font-sans text-black/40">
                          <span>Zoom: 100%</span>
                          <span>Interactive Node Connections</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 4. GAMIFICATION TAB */}
                {activeTab === "gamification" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-black/10 pb-4">
                      <span className="px-2 py-0.5 bg-accent-yellow/40 border border-black/10 rounded-full text-[10px] font-bold uppercase tracking-wide">
                        Progression &amp; Gamification
                      </span>
                      <h2 className="font-serif text-3xl font-bold text-text-nearblack mt-2">
                        Depth System &amp; Streaks
                      </h2>
                    </div>

                    <div className="space-y-6 text-sm text-text-nearblack/90 font-sans leading-relaxed">
                      <p>
                        Instead of traditional levels, Lorely rewards users with **Depth Points** and progression **Titles** as they complete challenges:
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-accent-pink/10 border border-accent-pink/20 p-4 rounded-xl text-center">
                          <span className="text-xl block mb-1">⚡</span>
                          <span className="text-xs uppercase font-bold text-black/40">Streak</span>
                          <p className="font-serif text-xl font-bold mt-1">12 Days</p>
                        </div>
                        <div className="bg-accent-blue/10 border border-accent-blue/20 p-4 rounded-xl text-center">
                          <span className="text-xl block mb-1">📈</span>
                          <span className="text-xs uppercase font-bold text-black/40">Current Depth</span>
                          <p className="font-serif text-xl font-bold mt-1">1,240</p>
                        </div>
                        <div className="bg-accent-green/10 border border-accent-green/20 p-4 rounded-xl text-center">
                          <span className="text-xl block mb-1">🏅</span>
                          <span className="text-xs uppercase font-bold text-black/40">Active Title</span>
                          <p className="font-serif text-sm font-bold mt-1 mt-2">Knowledge Cartographer</p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-black/[0.05]">
                        <h4 className="font-serif text-lg font-bold text-text-nearblack mb-2">
                          Lumi Personality Cards
                        </h4>
                        <div className="bg-[#FFFDF9] border border-black/10 rounded-xl p-4 flex gap-3 items-start">
                          <span className="text-2xl">🦉</span>
                          <div className="space-y-2">
                            <p className="text-xs font-semibold italic text-text-nearblack/75 leading-relaxed">
                              &ldquo;Hey! I noticed you were reading about operating systems. Did you know that early hacker culture at MIT was closely linked to model railroads? Want to dive into that history?&rdquo;
                            </p>
                            <span className="text-[10px] bg-accent-pink/10 text-accent-pink font-bold px-2 py-0.5 rounded-full block w-fit">
                              Lumi Companion Suggestion
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Notebook footer pagination */}
              <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-text-nearblack/40 font-sans">
                <span>Lorely Product Blueprint</span>
                <span className="font-handwriting text-[14px]">page 01 &bull; issue 3</span>
              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
