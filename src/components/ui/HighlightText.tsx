"use client";
import React from "react";
import { motion } from "framer-motion";

interface HighlightTextProps {
  children: React.ReactNode;
  color?: string; // Hex color code
  className?: string;
  delay?: number;
}

export default function HighlightText({
  children,
  color = "#FFD2D7", // default soft pink
  className = "",
  delay = 0.3,
}: HighlightTextProps) {
  return (
    <span className={`relative inline-block ${className}`}>
      {/* Elevated text above highlight */}
      <span className="relative z-10">{children}</span>
      
      {/* Animated Highlighter Stroke */}
      <span className="absolute left-0 right-0 bottom-[2px] h-[40%] -z-0 pointer-events-none">
        <svg
          className="w-full h-full overflow-visible"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 0 5 Q 25 1, 50 5 T 100 5"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.8 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.8,
              delay: delay,
              ease: "easeInOut",
            }}
          />
        </svg>
      </span>
    </span>
  );
}
