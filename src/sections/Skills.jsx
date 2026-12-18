import React, { useState } from "react";
import {
  FiLayers,
  FiDatabase,
  FiCpu,
  FiCloud,
  FiCompass,
  FiCheckCircle,
  FiTrendingUp,
} from "react-icons/fi";
import { skillCategories } from "../data/skills";

const categoryIcons = {
  fullstack: FiLayers,
  database: FiDatabase,
  ai: FiCpu,
  production: FiCloud,
  architecture: FiCompass,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const visibleCategories =
    activeTab === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="relative overflow-hidden  py-4 sm:py-6 lg:py-10">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="emerald-radial-glow pointer-events-none absolute top-1/4 -left-24 w-95 h-380px rounded-full blur-3xl opacity-60"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium tracking-wide uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
              <span>TECHNICAL STACK</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-var(--text-main) leading-tight">
              Skills &amp;{" "}
              <span className="text-outline-emerald">Engineering</span>{" "}
              <span className="text-emerald-400">Roadmap</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-var(--text-muted) leading-relaxed">
              Core full-stack tools I build with today, paired with the
              advanced backend, AI, and production engineering stack from my
              Next Level Web Development track.
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <FiCheckCircle className="w-3.5 h-3.5" />
              <span>Core Stack</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-var(--card-bg) text-var(--text-muted) border border-var(--card-border)">
              <FiTrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>Mastering Now</span>
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
              activeTab === "all"
                ? "bg-emerald-500 text-#07100D border-emerald-400 font-semibold shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                : "bg-var(--card-bg) text-var(--text-muted) border-var(--card-border) hover:border-emerald-500/40 hover:text-emerald-400"
            }`}
          >
            All Domains
          </button>

          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.id];
            const isActive = activeTab === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-emerald-500 text-#07100D border-emerald-400 font-semibold shadow-0_0_20px_rgba(16,185,129,0.25)"
                    : "bg-var(--card-bg) text-var(--text-muted) border-var(--card-border) hover:border-emerald-500/40 hover:text-emerald-400"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category) => {
            const Icon = categoryIcons[category.id];
            const isFullWidth =
              activeTab !== "all" ||
              (activeTab === "all" && category.id === "architecture");

            return (
              <article
                key={category.id}
                className={`glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between ${
                  isFullWidth ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-var(--text-main)">
                        {category.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-var(--text-muted) mt-1">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Clean Pill Badges */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => {
                      const isCore = skill.level === "Core";

                      return (
                        <span
                          key={skill.name}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                            isCore
                              ? "bg-emerald-500/12 text-var(--text-main) border-emerald-500/35"
                              : "bg-var(--bg-secondary)/80 text-[var(--text-muted) border-var(--card-border)"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isCore ? "bg-emerald-400" : "bg-emerald-500/35"
                            }`}
                          />
                          <span>{skill.name}</span>
                          <span
                            className={`text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                              isCore
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-white/5 text-var(--text-muted)"
                            }`}
                          >
                            {isCore ? "Core" : "Learning"}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}