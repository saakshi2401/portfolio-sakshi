"use client";
import React from "react";
import { motion } from "framer-motion";
import WashiTape from "./WashiTape";

interface StickyNoteProps {
  children: React.ReactNode;
  color?: "pink" | "green" | "blue" | "cream" | "lavender" | "yellow";
  className?: string;
  tapeColor?: string;
  tapeAngle?: number;
  rotation?: number;
}

const colorMap = {
  pink: "bg-accent-pink",
  green: "bg-accent-green",
  blue: "bg-accent-blue",
  cream: "bg-accent-cream",
  lavender: "bg-accent-lavender",
  yellow: "bg-accent-yellow",
};

export default function StickyNote({
  children,
  color = "yellow",
  className = "",
  tapeColor,
  tapeAngle = -5,
  rotation = 2,
}: StickyNoteProps) {
  const bgClass = colorMap[color] || "bg-accent-yellow";

  // Washi tape maps
  const defaultTapeColorMap = {
    yellow: "bg-accent-pink/40",
    pink: "bg-accent-blue/40",
    blue: "bg-accent-green/40",
    green: "bg-accent-lavender/40",
    lavender: "bg-accent-yellow/40",
    cream: "bg-accent-pink/40",
  };

  return (
    <motion.div
      className={`relative p-6 pt-10 shadow-[4px_12px_24px_rgba(0,0,0,0.06)] border border-black/[0.04] rounded-xs hover-wiggle cursor-default ${bgClass} ${className}`}
      style={{ rotate: rotation }}
      whileHover={{ scale: 1.02, rotate: rotation + 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Tape pinned to top */}
      <WashiTape
        color={tapeColor || defaultTapeColorMap[color]}
        className="top-[-14px] left-1/2 transform -translate-x-1/2"
        angle={tapeAngle}
      />
      
      {/* Note content in handwriting font */}
      <div className="font-handwriting text-2xl text-text-nearblack/90 leading-relaxed">
        {children}
      </div>
    </motion.div>
  );
}
