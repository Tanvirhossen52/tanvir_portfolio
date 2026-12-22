import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDatabase,
  FiServer,
  FiLayers,
} from "react-icons/fi";

const quickHighlights = [
  { icon: FiLayers, label: "React & TypeScript UI" },
  { icon: FiServer, label: "Node & Express APIs" },
  { icon: FiDatabase, label: "PostgreSQL & NeonDB" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-[calc(100vh-4rem)]  py-4 sm:py-6 lg:py-10"
    >
     {/* Ambient Emerald Glow */}
      <div
        aria-hidden="true"
  className="emerald-radial-glow pointer-events-none absolute
             -top-24 right-0 lg:right-12
             w-85 sm:w-120 h-85 sm:h-120
             rounded-full blur-2xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"> 
          {/* Left Column: Intro, Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Role Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-(--text-accent) text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 status-dot-glow" />
              <span>Full-Stack Web Developer</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-medium text-(--text-muted)">
                Hi, I&apos;m{" "}
                <span className="text-(--text-main) font-semibold">
                  Tanvir Hossen
                </span>
              </p>

              <h1 className="text-2xl sm:text-3xl xl:text-5xl font-extrabold tracking-tight leading-[1.12] text-(--text-main)">
                Building Reliable{" "}
                <span className="text-(--text-accent)">Full-Stack</span>{" "}
                <span className="text-outline-emerald block sm:inline">
                 <br /> Web Systems
                </span>
              </h1>
            </div>

            {/* Value Proposition & Career Transition */}
            <p className="text-base leading-relaxed text-(--text-muted) max-w-2xl">
              Transitioning from hands-on industrial plant operation and
              troubleshooting in Saudi Arabia into software engineering. I craft
              responsive interfaces with{" "}
              <span className="text-(--text-main) font-medium">
                React, TypeScript, and Tailwind CSS
              </span>{" "}
              and design structured backend APIs and relational databases with{" "}
              <span className="text-(--text-main) font-medium">
                Node.js, Express, and PostgreSQL
              </span>
              .
            </p>

            {/* Quick Stack Advanced Highlights */}

            {/* <div className="flex flex-wrap gap-2.5 pt-1">
              {quickHighlights.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium glass-card text-(--text-main)"
                >
                  <Icon className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{label}</span>
                </span>
              ))}
            </div> */}

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-emerald-500 text-emerald-base hover:bg-emerald-400 transition-all duration-200 shadow-[0_0_25px_rgba(16,185,129,0.28)]"
              >
                <span>Explore Projects</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="/resume/Tanvir_Hossen_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold glass-card text-(--text-main) hover:text-emerald-500"
              >
                <FiDownload className="w-4 h-4 text-emerald-500" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
            

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-(--text-muted) hover:text-emerald-500"
              >
                <FiGithub className="w-4 h-4" />
              </a>

              <a
                href="https://linkedin.com/in/tanvir-hossen-dev"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-(--text-muted) hover:text-emerald-500"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>

              <Link
                to="/contact"
                aria-label="Contact Page"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-(--text-muted) hover:text-emerald-500"
              >
                <FiMail className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Single Glassmorphic Portrait Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-97.5 sm:max-w-105">
              {/* Floating REST API Pill */}
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass-card animate-float absolute -top-4 -left-4 z-20">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-semibold tracking-wide text-emerald-500">
                  &lt;/&gt; REST APIs
                </span>
              </div>

              {/* Floating ERD / Schema Pill */}
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass-card animate-float-delayed absolute bottom-20 -right-5 z-20">
                <FiDatabase className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-xs font-semibold tracking-wide text-(--text-main)">
                  ERD &amp; SQL (3NF)
                </span>
              </div>
          {/* Right Column: Minimalistic Frosted Glassmorphic Portrait Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-90 sm:max-w-97.5">
              {/* Subtle Ambient Emerald Radial Glow */}
              <div
                aria-hidden="true"
                className="emerald-radial-glow pointer-events-none absolute -inset-6 rounded-full blur-2xl opacity-70"
              />

              {/* Ultra-Clean Frosted Glassmorphic Frame */}
              <div className="relative glass-card rounded-3xl p-3">
                {/* Minimal Empty Portrait Area (Ready for your photo) */}
                <div className="relative rounded-2xl overflow-hidden border border-(--card-border) bg-emerald-950/15 aspect-[4/4.6]">
                  <img src="/public/images/profile.jpg" alt="" srcset="" />
                </div>

                {/* Single Understated Footer Strip */}
                <div className="mt-3 px-2 pt-2.5 pb-1 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 status-dot-glow shrink-0" />
                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-(--text-main) leading-tight truncate">
                        Tanvir Hossen
                      </h2>
                      <p className="text-[11px] text-(--text-muted) leading-tight mt-0.5 truncate">
                        Full-Stack Developer
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-(--text-muted) whitespace-nowrap shrink-0">
                    KSA / Remote
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  
 </div>

 </div>
     
      
    </section>
  );
}
