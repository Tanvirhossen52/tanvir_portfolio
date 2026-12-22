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
  const [activeTab, setActiveTab] = useState("fullstack");

  const activeCategory =
    skillCategories.find((category) => category.id === activeTab) ??
    skillCategories[0];

  const Icon = categoryIcons[activeCategory.id];

  return (
    <section
      id="skills"
      className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center py-8 lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-32 w-96 h-96 rounded-full blur-3xl opacity-60 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18)_0%,rgba(16,185,129,0.04)_45%,transparent_70%)]"
      />

      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Technical Skills
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-(--text-main)">
            Skills <span className="text-outline-emerald">&amp;{" "}</span> 
            <span className="text-emerald-700 dark:text-emerald-400">
              Expertise
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-(--text-muted) max-w-xl">
            A focused overview of my core development stack and the areas I am
            currently improving.
          </p>
        </div>

        {/* Category selector */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex gap-2 overflow-x-auto pb-3 mb-5 scrollbar-none"
        >
          {skillCategories.map((category) => {
            const CategoryIcon = categoryIcons[category.id];
            const isActive = activeTab === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-emerald-500 text-emerald-base border-emerald-400"
                    : "bg-(--card-bg) text-(--text-muted) border-(--card-border) hover:border-emerald-500/40 hover:text-emerald-700 dark:hover:text-emerald-400"
                }`}
              >
                <CategoryIcon className="w-4 h-4" />
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Active category */}
        <article className="relative overflow-hidden rounded-3xl border border-(--card-border) bg-(--card-bg) backdrop-blur-xl p-5 sm:p-7">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-20 w-56 h-56 rounded-full bg-emerald-500/10 blur-3xl"
          />

          <div className="relative">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                <Icon className="w-5 h-5" />
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                  {activeCategory.label}
                </h3>

                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {activeCategory.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {activeCategory.skills.map((skill) => {
                const isCore = skill.level === "Core";

                return (
                  <div
                    key={skill.name}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border ${
                      isCore
                        ? "bg-emerald-500/10 border-emerald-500/30 text-[var(--text-main)]"
                        : "bg-[var(--bg-secondary)] border-[var(--card-border)] text-[var(--text-muted)]"
                    }`}
                  >
                    {isCore ? (
                      <FiCheckCircle className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <FiTrendingUp className="w-4 h-4 text-emerald-500/70" />
                    )}

                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-5 mt-6 pt-4 border-t border-[var(--card-border)] text-xs text-[var(--text-muted)]">
              <span>
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {activeCategory.skills.filter(
                    (skill) => skill.level === "Core",
                  ).length}
                </strong>{" "}
                core skills
              </span>

              <span>
                <strong className="text-[var(--text-main)]">
                  {activeCategory.skills.filter(
                    (skill) => skill.level !== "Core",
                  ).length}
                </strong>{" "}
                learning
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}