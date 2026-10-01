"use client";
import React, { useState } from "react";
import { Mail, Linkedin, Github, Phone, Send, CheckCircle, BookOpen } from "lucide-react";
import WashiTape from "../ui/WashiTape";
import Doodle from "../ui/Doodle";

import { ContactConfig } from "@/data/portfolioConfig";

interface ContactProps {
  config: ContactConfig;
}

export default function Contact({ config }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    // Construct WhatsApp message URL
    const messageText = `Dear Sakshi, my name is ${name}. You can write back to me at ${email}. Here is what I wanted to tell you: ${message}`;
    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodedText}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
    
    // Show success confirmation on screen
    setSent(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setSent(false);
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-24 px-6 bg-bg-warm overflow-hidden">
      
      {/* Decorative Grid Page Binder background detail */}
      <div className="absolute top-0 bottom-0 right-10 w-24 bg-grid-paper border-l border-black/5 opacity-50 hidden lg:block" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 relative">
          <Doodle type="sparkle" className="absolute top-[-25px] right-[30%] w-10 h-10 text-accent-pink" />
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-nearblack font-normal">
            Let&apos;s <span className="italic font-bold">Build Something Interesting</span>
          </h2>
          <p className="font-handwriting text-xl text-text-nearblack/50 mt-2 max-w-3xl mx-auto">
            I am currently looking for internship opportunities where I can apply my skills in Data Analytics and Frontend Development while continuing to explore AI, UI/UX and product development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Social Connections Pinned note (5 cols) */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Lined Page card showing contact details */}
            <div className="relative p-6 pt-10 bg-[#FFFDF9] border border-black/10 rounded-lg shadow-[3px_9px_20px_rgba(0,0,0,0.04)] rotate-[-1deg] flex-1">
              <WashiTape color="bg-accent-pink/40" className="top-[-12px] left-10 w-24 h-7" angle={-3} />
              
              <div className="absolute left-3 top-0 bottom-0 flex flex-col justify-around py-4 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full bg-bg-warm border border-black/10 shadow-inner" />
                ))}
              </div>
              <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-red-400/40 pointer-events-none" />

              <div className="pl-6 space-y-6">
                <h3 className="font-serif text-xl font-bold text-text-nearblack border-b border-black/[0.04] pb-2">
                  Direct Lines
                </h3>

                <div className="font-handwriting text-xl text-text-nearblack/80 space-y-5 leading-none pt-2 font-medium">
                  
                  {/* Email */}
                  <a
                    href={`mailto:${config.email}`}
                    className="flex items-center gap-3 hover:text-accent-pink transition-colors p-1"
                  >
                    <Mail className="w-5 h-5 text-text-nearblack/60 shrink-0" />
                    <span>{config.email}</span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={config.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-accent-blue transition-colors p-1"
                  >
                    <Linkedin className="w-5 h-5 text-text-nearblack/60 shrink-0" />
                    <span>{config.linkedin.replace("https://", "")}</span>
                  </a>

                  {/* GitHub */}
                  <a
                    href={config.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-accent-green transition-colors p-1"
                  >
                    <Github className="w-5 h-5 text-text-nearblack/60 shrink-0" />
                    <span>{config.github.replace("https://", "")}</span>
                  </a>

                  {/* Medium */}
                  <a
                    href={config.medium}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-accent-pink/80 transition-colors p-1"
                  >
                    <BookOpen className="w-5 h-5 text-text-nearblack/60 shrink-0" />
                    <span>{config.medium.replace("https://", "")}</span>
                  </a>

                  {/* Phone */}
                  <div className="flex items-center gap-3 p-1">
                    <Phone className="w-5 h-5 text-text-nearblack/60 shrink-0" />
                    <span>+{config.whatsappNumber}</span>
                  </div>

                </div>
              </div>
            </div>

            {/* Little stamp sticker */}
            <div className="self-center bg-accent-yellow p-4 border border-black/10 rounded-sm shadow-sm rotate-[4deg] font-handwriting text-center max-w-[200px]">
              <span className="text-xl">📫</span>
              <p className="text-sm font-bold text-text-nearblack mt-1 leading-tight">
                Response time:<br />within 24 hours
              </p>
            </div>

          </div>

          {/* Right Block: Interactive Form styled as lined notepad (7 cols) */}
          <div className="md:col-span-7">
            
            <form
              onSubmit={handleSubmit}
              className="relative bg-white border border-black/10 rounded-lg shadow-[4px_12px_28px_rgba(0,0,0,0.05)] p-8 overflow-hidden flex flex-col justify-between h-full"
            >
              {/* Notebook binding rings on top */}
              <div className="absolute top-0 left-0 right-0 h-4 bg-accent-blue/10 flex justify-around px-8 border-b border-black/5 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-3 h-5 bg-[#FAF8F4] border border-black/10 rounded-full translate-y-[-10px]" />
                ))}
              </div>

              {sent ? (
                <div className="pt-8 flex flex-col items-center justify-center text-center space-y-4 my-auto">
                  <CheckCircle className="w-16 h-16 text-accent-green animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-text-nearblack">
                    Note Received!
                  </h3>
                  <p className="font-handwriting text-lg text-text-nearblack/60 max-w-sm">
                    Thank you, {name}. Your letter has been pinned to my board. I will get back to you soon!
                  </p>
                </div>
              ) : (
                <div className="pt-6 space-y-6 flex-1 flex flex-col">
                  
                  {/* Name field */}
                  <div className="flex flex-col">
                    <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                      Dear Sakshi, my name is...
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full border-b-2 border-black/10 focus:border-accent-pink outline-none font-handwriting text-xl text-text-nearblack/90 py-1 transition-colors bg-transparent placeholder-black/20"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col">
                    <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                      You can write back to me at...
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      required
                      className="w-full border-b-2 border-black/10 focus:border-accent-blue outline-none font-handwriting text-xl text-text-nearblack/90 py-1 transition-colors bg-transparent placeholder-black/20"
                    />
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col flex-1">
                    <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                      Here is what I wanted to tell you:
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your message details..."
                      required
                      rows={5}
                      className="w-full flex-1 border-b-2 border-black/10 focus:border-accent-green outline-none font-handwriting text-xl text-text-nearblack/90 py-1 transition-colors bg-transparent resize-none placeholder-black/20"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="group px-6 py-3 bg-text-nearblack hover:bg-black text-bg-warm font-semibold rounded-lg shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
                    >
                      Send Message
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                </div>
              )}
            </form>
            
          </div>

        </div>

      </div>
      
    </section>
  );
}
