import React from "react";

interface WashiTapeProps {
  color?: string; // Tailwind bg class
  className?: string;
  angle?: number; // rotation angle
}

export default function WashiTape({
  color = "bg-accent-pink/40",
  className = "",
  angle = -3,
}: WashiTapeProps) {
  return (
    <div
      className={`absolute h-8 w-24 backdrop-blur-[1px] border-l border-r border-dashed border-black/10 select-none shadow-[0_1px_2px_rgba(0,0,0,0.05)] ${color} ${className}`}
      style={{
        transform: `rotate(${angle}deg)`,
        clipPath: "polygon(0% 15%, 5% 0%, 95% 0%, 100% 12%, 98% 85%, 92% 100%, 8% 100%, 0% 88%)",
      }}
    />
  );
}
