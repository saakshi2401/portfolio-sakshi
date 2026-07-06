"use client";
import React from "react";
import { motion } from "framer-motion";
import Doodle from "../ui/Doodle";

export default function Header() {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Playground", href: "#playground" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-bg-warm/80 backdrop-blur-md border-b border-black/[0.04] px-6 py-4 flex items-center justify-between">
      
      {/* Brand logo styled like plm. */}
      <a href="#" className="relative group select-none">
        <span className="font-serif text-3xl font-bold tracking-tight text-text-nearblack group-hover:text-black">
          sakshi<span className="text-accent-pink font-extrabold font-sans">.</span>
        </span>
        {/* Tiny hand-drawn circle sticker around the dot on hover */}
        <span className="absolute bottom-0 right-[-8px] w-4 h-4 rounded-full border border-dashed border-accent-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </a>

      {/* Navigation Ribbons */}
      <nav className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => {
          // Semi-random rotation for tactile paper tab look
          const angle = (link.label.length % 3) - 1.5;
          return (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ scale: 1.05, rotate: angle * -1 }}
              style={{ rotate: angle }}
              className="px-3 py-1.5 font-medium text-sm text-text-nearblack/75 hover:text-black hover:bg-white hover:shadow-[0_4px_10px_rgba(0,0,0,0.03)] border border-transparent hover:border-black/5 rounded-md transition-all duration-200"
            >
              {link.label}
            </motion.a>
          );
        })}
      </nav>

      {/* CTA Let's Work */}
      <div>
        <a
          href="#contact"
          className="px-4 py-2 bg-accent-pink/45 hover:bg-accent-pink text-text-nearblack font-semibold rounded-full text-xs uppercase tracking-wider border border-black/[0.06] shadow-sm hover:shadow-md transition-all duration-200"
        >
          Let&apos;s Work
        </a>
      </div>

    </header>
  );
}
