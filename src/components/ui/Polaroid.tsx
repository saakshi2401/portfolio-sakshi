"use client";
import React from "react";
import { motion } from "framer-motion";
import WashiTape from "./WashiTape";

interface PolaroidProps {
  title: string;
  subtitle?: string;
  imageComponent?: React.ReactNode;
  className?: string;
  rotation?: number;
  tapeColor?: string;
}

export default function Polaroid({
  title,
  subtitle,
  imageComponent,
  className = "",
  rotation = -2,
  tapeColor = "bg-accent-pink/40",
}: PolaroidProps) {
  return (
    <motion.div
      className={`relative p-4 pb-6 bg-white shadow-[3px_9px_20px_rgba(0,0,0,0.06)] border border-black/[0.05] rounded-xs flex flex-col items-center select-none ${className}`}
      style={{ rotate: rotation }}
      whileHover={{ scale: 1.03, rotate: rotation + 1.5, zIndex: 10 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Washi Tape on top */}
      <WashiTape color={tapeColor} className="top-[-12px] left-1/2 transform -translate-x-1/2 w-20 h-6" angle={3} />

      {/* Photo area */}
      <div className="w-full aspect-square bg-[#eae8e4] rounded-xs overflow-hidden flex items-center justify-center border border-black/[0.04] relative">
        {imageComponent ? (
          imageComponent
        ) : (
          <div className="w-full h-full bg-gradient-to-tr from-accent-pink/30 to-accent-blue/30 flex items-center justify-center">
            <span className="text-3xl filter grayscale-[10%]">📷</span>
          </div>
        )}
      </div>

      {/* Caption at the bottom */}
      <div className="mt-3 text-center font-handwriting">
        <h4 className="text-xl text-text-nearblack/90 font-bold leading-none">{title}</h4>
        {subtitle && <p className="text-xs text-text-nearblack/50 mt-1 leading-none">{subtitle}</p>}
      </div>
    </motion.div>
  );
}
