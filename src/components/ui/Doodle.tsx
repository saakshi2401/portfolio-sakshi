"use client";
import React from "react";
import { motion } from "framer-motion";

interface DoodleProps {
  type: "sparkle" | "star" | "arrow-down" | "arrow-up" | "loop" | "paperclip" | "check";
  color?: string;
  className?: string;
  animate?: boolean;
}

export default function Doodle({
  type,
  color = "currentColor",
  className = "",
  animate = true,
}: DoodleProps) {
  let svgContent = null;
  let viewBox = "0 0 100 100";

  switch (type) {
    case "sparkle":
      svgContent = (
        <path
          d="M 50 10 C 50 35, 65 50, 90 50 C 65 50, 50 65, 50 90 C 50 65, 35 50, 10 50 C 35 50, 50 35, 50 10 Z"
          fill={color}
        />
      );
      break;
    case "star":
      svgContent = (
        <path
          d="M 50 15 L 61 38 L 86 41 L 67 58 L 73 83 L 50 70 L 27 83 L 33 58 L 14 41 L 39 38 Z"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    case "arrow-down":
      viewBox = "0 0 100 80";
      svgContent = (
        <path
          d="M 15 15 Q 40 45, 75 35 M 75 35 L 55 25 M 75 35 L 65 55"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    case "arrow-up":
      viewBox = "0 0 100 80";
      svgContent = (
        <path
          d="M 15 65 Q 40 35, 75 45 M 75 45 L 65 25 M 75 45 L 55 55"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    case "loop":
      viewBox = "0 0 120 100";
      svgContent = (
        <path
          d="M 15 50 Q 45 10, 65 35 Q 85 60, 55 75 Q 35 85, 45 55 C 55 25, 95 35, 105 50 M 105 50 L 90 40 M 105 50 L 95 65"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    case "paperclip":
      viewBox = "0 0 60 100";
      svgContent = (
        <path
          d="M 30 15 L 30 75 C 30 85, 15 85, 15 75 L 15 35 C 15 20, 45 20, 45 35 L 45 80 C 45 95, 5 95, 5 80 L 5 45"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    case "check":
      svgContent = (
        <path
          d="M 20 50 L 40 70 L 80 30"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
  }

  const animateProp = animate ? { y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] } : undefined;
  const transitionProp = animate ? { duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" as const } : undefined;

  return (
    <motion.svg
      className={`${className} select-none pointer-events-none`}
      viewBox={viewBox}
      animate={animateProp}
      transition={transitionProp}
    >
      {svgContent}
    </motion.svg>
  );
}
