import Link from "next/link";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import CurrentlyBuilding from "@/components/sections/CurrentlyBuilding";
import Playground from "@/components/sections/Playground";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Floating Header */}
      <Header />

      <main className="flex-1">
        {/* 1. Hero Editorial Section */}
        <Hero />

        {/* 2. About Scrapbook Story */}
        <About />

        {/* 3. Selected Projects Grid */}
        <Projects />

        {/* 4. Internship Log Experience */}
        <Experience />

        {/* 5. Skills Tag Clouds */}
        <Skills />

        {/* 6. Current Side Quest */}
        <CurrentlyBuilding />

        {/* 7. Playground Sandbox */}
        <Playground />

        {/* 8. Lined Notebook Contact Form */}
        <Contact />
      </main>

      {/* Magazine Footer */}
      <footer className="w-full bg-[#FAF8F4] border-t border-black/[0.06] py-12 px-6 text-center select-none">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-handwriting text-lg text-text-nearblack/40">
            Hand-assembled with care &amp; clean code &bull; Maharashtra, India
          </p>
          <p className="font-sans text-xs font-bold uppercase tracking-widest text-text-nearblack/30">
            &copy; 2026 Sakshi Avinash Patil &bull;{" "}
            <Link href="/admin" className="hover:text-text-nearblack transition-colors cursor-pointer">
              Portfolio Issue No. 3
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
