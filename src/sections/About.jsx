import React from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiCode,
  FiShield,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

const principles = [
  {
    icon: FiSearch,
    title: "AI Workflows & Knowledge Search",
    description: "OpenAI integrations, RAG pipelines, and vector-backed automation grounded in your data.",
  },
  {
    icon: FiCode,
    title: "SaaS & Multi-Role Platforms:",
    description: "End-to-end products using TypeScript, Next.js, React, Node/Express/NestJS, and PostgreSQL/Prisma.",
  },
  {
    icon: FiShield,
    title: "Production-Ready Delivery",
    description: "Redis caching, Docker/NGINX containerization, and AWS/CI/CD workflows built for real traffic.",
  },
];

const metrics = [
  ["Full-Stack", "End-to-end delivery"],
  ["3NF SQL", "Normalized schemas"],
  ["REST APIs", "Secure modular APIs"],
];

export default function About() {
  return (
    <section
  id="about"
  className="relative overflow-hidden min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] flex items-center py-4 lg:py-5"
>
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-60 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18)_0%,rgba(16,185,129,0.04)_45%,transparent_70%)]"
  />

  <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
    {/* Compact header */}
    <div className="max-w-3xl mb-4 lg:mb-5">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        Engineering Profile
      </div>

      <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-(--text-main)">
        Designing Reliable Systems From{" "}
        <span className="text-outline-emerald">Interface</span>{" "}
        to{" "}
        <span className="text-outline-emerald">Database</span>
      </h2>

      <p className="mt-2 text-sm text-(--text-muted) max-w-2xl leading-relaxed">
        Combining hands-on industrial troubleshooting with modern full-stack
        engineering to create reliable and maintainable applications.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
      {/* Profile card */}
      <article className="lg:col-span-7 rounded-3xl border border-(--card-border) bg-(--card-bg) backdrop-blur-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-(--card-border)">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-(--text-main)">
              I'm Tanvir Hossen
            </h3>

            <p className="text-xs text-(--text-muted) mt-0.5">
               a Full-Stack Software Engineer 
            </p>
          </div>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            KSA / Remote
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-(--text-muted)">
         who turns business bottlenecks into shipped web products and practical AI solutions. My focus is simple: 


          <span className="text-(--text-main) font-medium">
            clean architecture, predictable data, and software that stays stable in production.
          </span>
        <span className=" font-medium">  Why Clients Trust My Process:</span> Before writing software, I worked in industrial operations where downtime had real consequences. That mindset shapes every project I build—diagnose the root problem first, design resilient APIs and schemas, and keep edge cases under control.
        </p>

        <div className="flex flex-wrap gap-2 mt-3">
          {[
            "React",
            "TypeScript",
            "Node.js",
            "Express",
            "PostgreSQL",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border border-(--card-border) bg-emerald-500/5 text-(--text-main)"
            >
              <FiCheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              {item}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-(--card-border)">
          {metrics.map(([title, subtitle]) => (
            <div
              key={title}
              className="rounded-xl border border-(--card-border) bg-emerald-500/5 p-3"
            >
              <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {title}
              </h4>

              <p className="text-xs text-(--text-muted) mt-0.5">
                {subtitle}
              </p>
            </div>
          ))}
        </div>
      </article>

      {/* Principles card */}
      <article className="lg:col-span-5 rounded-3xl border border-(--card-border) bg-(--card-bg) backdrop-blur-xl p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-(--card-border)">
          <h3 className="text-lg font-bold text-(--text-main)">
            What I Deliver
          </h3>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-500 transition-colors"
          >
            Discuss
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3 mt-3">
          {principles.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                <Icon className="w-4 h-4" />
              </div>

              <div>
                <h4 className="text-sm font-bold text-(--text-main)">
                  {title}
                </h4>

                <p className="text-xs text-(--text-muted) leading-relaxed mt-0.5">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  </div>
</section>
  );
}