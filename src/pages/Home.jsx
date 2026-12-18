import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Education from "../sections/Education";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";
import Footer from "../components/Footer";

export default function Home({ theme, onToggleTheme }) {
  return (
    <div className="relative min-h-screen font-[Poppins] bg-(--bg-primary) text-var(--text-main) selection:bg-emerald-500/30 selection:text-emerald-200 transition-colors duration-300 overflow-x-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern bg-grid-fade"
      />

      <div className="relative z-10">
        <Navbar theme={theme} onToggleTheme={onToggleTheme} />

        <main className="pt-16">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}