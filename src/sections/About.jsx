import React from "react";
import { Link } from "react-router-dom";
import {
  FiLayers,
  FiSearch,
  FiCode,
  FiShield,
  FiArrowUpRight,
} from "react-icons/fi";

const metrics = [
  { title: "Full-Stack", subtitle: "End-to-end delivery" },
  { title: "3NF SQL", subtitle: "Normalized schemas", mono: true },
  { title: "REST APIs", subtitle: "Modular & JWT-secured", mono: true },
];

const workflowSteps = [
  { step: "01", title: "UI Layer", tech: "React / Tailwind" },
  { step: "02", title: "API Layer", tech: "Node / Express" },
  { step: "03", title: "Auth & Logic", tech: "TypeScript / JWT" },
  { step: "04", title: "Data Layer", tech: "PostgreSQL / NeonDB" },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "NeonDB", "SQL (3NF)", "ERD Modeling"],
  },
  {
    category: "Tools & Cloud",
    items: ["Git", "GitHub", "Vercel", "Firebase", "Postman"],
  },
];

const principles = [
  {
    icon: FiSearch,
    title: "Root-Cause Thinking",
    description: "Trace issues systematically from logs to schema.",
  },
  {
    icon: FiCode,
    title: "Fundamentals Over Hype",
    description: "Raw SQL & clear control flow before abstractions.",
  },
  {
    icon: FiShield,
    title: "Production Pragmatism",
    description: "Lightweight, maintainable solutions built to scale.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden  py-4 sm:py-6 lg:py-10 ">
      {/* Ambient Emerald Radial Glows */}
      <div
        aria-hidden="true"
        className="emerald-radial-glow pointer-events-none absolute -top-24 -left-24 w-105 h-105 rounded-full blur-3xl opacity-75"
      />
      <div
        aria-hidden="true"
        className="emerald-radial-glow pointer-events-none absolute bottom-0 -right-24 w-90 h-90 rounded-full blur-3xl opacity-55"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[11px] sm:text-xs font-semibold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
            <span>ENGINEERING PROFILE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-(--text-main) leading-[1.15]">
            Designing Reliable Systems From{" "}
            <span className="text-outline-emerald">Interface</span>{" "}
            <span className="text-emerald-500">to Database</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-(--text-muted) leading-relaxed max-w-2xl">
            Combining systematic industrial troubleshooting with clean
            full-stack architecture to build maintainable, type-safe, and
            production-ready web applications.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Main Glassmorphic Bio Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-(--card-border)">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-(--text-main) tracking-tight">
                    Tanvir Hossen &mdash; Full-Stack Web Developer
                  </h3>
                  <p className="text-xs text-(--text-muted) mt-0.5">
                    React &bull; TypeScript &bull; Node.js &bull; Express &bull;
                    PostgreSQL
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  KSA / Remote
                </span>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-(--text-muted)">
                <p>
                  I transitioned into software engineering from hands-on
                  industrial plant operations and root-cause troubleshooting in
                  Saudi Arabia. Operating mission-critical machinery taught me
                  how to diagnose failures methodically, respect system
                  constraints, and prioritize long-term reliability over quick
                  patches.
                </p>
                <p>
                  I apply that same engineering discipline across the full web
                  stack using{" "}
                  <span className="text-(--text-main) font-medium">
                    React, TypeScript, Node.js, Express, and PostgreSQL
                  </span>
                  . I work fundamentals-first: strict type safety, clean REST
                  contracts, JWT role-based authentication, and properly
                  normalized relational schemas (
                  <span className="text-emerald-500 font-medium font-mono text-xs sm:text-[13px]">
                    0NF &rarr; 3NF
                  </span>
                  ).
                </p>
              </div>

              {/* Bottom Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-5 border-t border-(--card-border)">
                {metrics.map((metric) => (
                  <div
                    key={metric.title}
                    className="rounded-2xl p-3.5 border border-(--card-border) bg-emerald-500/5"
                  >
                    <div
                      className={`text-base font-bold text-emerald-500 ${
                        metric.mono ? "font-mono" : ""
                      }`}
                    >
                      {metric.title}
                    </div>
                    <div className="text-xs text-(--text-muted) mt-0.5">
                      {metric.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Full-Stack Delivery Workflow Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-5">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-(--text-main)">
                    Full-Stack Delivery Workflow
                  </h4>
                  <p className="text-xs text-(--text-muted) mt-0.5">
                    How I structure applications from pixel to persisted row
                  </p>
                </div>
                <span className="hidden sm:inline-block font-mono text-[11px] text-emerald-500 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  4 Layers
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {workflowSteps.map((item, idx) => (
                  <div
                    key={item.step}
                    className="rounded-2xl p-3.5 border border-(--card-border) bg-emerald-500/5"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-emerald-500">
                        {item.step}
                      </span>
                      {idx < workflowSteps.length - 1 && (
                        <span className="hidden sm:block w-5 h-px bg-emerald-500/40" />
                      )}
                    </div>
                    <div className="text-sm font-bold text-(--text-main)">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-(--text-muted) mt-0.5">
                      {item.tech}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Core Engineering Stack Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-(--card-border)">
                <h4 className="text-sm sm:text-base font-bold text-(--text-main)">
                  Core Engineering Stack
                </h4>
                <FiLayers className="w-4 h-4 text-emerald-500" />
              </div>

              {techStack.map((group) => (
                <div key={group.category} className="space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium border border-(--card-border) bg-emerald-500/5 text-(--text-main)"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Engineering Principles Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-(--card-border)">
                <h4 className="text-sm sm:text-base font-bold text-(--text-main)">
                  Engineering Principles
                </h4>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500 hover:text-emerald-400 transition-colors"
                >
                  <span>Discuss a project</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {principles.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-500 shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-(--text-main)">
                      {title}
                    </h5>
                    <p className="text-xs text-(--text-muted) leading-relaxed mt-0.5">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
