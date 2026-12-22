import React, { useState } from "react";
import {
  FiFolder,
  FiExternalLink,
  FiGithub,
  FiClock,
  FiLayers,
} from "react-icons/fi";
import { projectsData } from "../data/projects";

const filters = [
  { id: "all", label: "Top 2 Showcase" },
  { id: "backend", label: "Backend & API" },
  { id: "frontend", label: "Frontend & App" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  // Always cap at 4 best projects
  const topFour = projectsData.slice(0, 4);

 const filteredProjects =
    activeFilter === "all"
      ? topFour.slice(0, 2)
      : topFour.filter((project) => {
          const cat = project.category.toLowerCase();
          if (activeFilter === "backend") {
            return cat.includes("backend") || cat.includes("api");
          }
          return cat.includes("frontend") || cat.includes("full-stack");
        });

  return (
    <section
      id="projects"
      className="relative overflow-hidden  py-4 sm:py-6 lg:py-10"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(16,185,129,.14),transparent_55%)]"
      />

      <div className="relative   max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6  mb-4 sm:mb-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-(--text-accent) text-xs font-medium tracking-wide uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
              <span>Selected Work</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold tracking-tight text-var(--text-main) leading-tight">
              Featured{" "}
              <span className="text-outline-emerald">Engineering</span>{" "}
              <span className="text-(--text-accent)">Projects</span>
            </h2>

            <p className="mt-2 text-sm sm:text-base text-var(--text-muted) leading-relaxed">
              every slot represents real architecture, clean execution, and
              practical value.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-emerald-600 text-#07100D border-emerald-500 font-semibold shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                      : "bg-var(--card-bg) text-var(--text-muted) border-var(--card-border) hover:border-emerald-500/40 hover:text-emerald-400"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Curated Grid (Max 2 Projects) */}
        <div className="grid grid-cols-1   md:grid-cols-2 gap-4">
          {filteredProjects.map((project) => {
            const isSlotReserved = Boolean(project.isPlaceholder);

            return (
              <article
                key={project.id}
                style={{
    border: isSlotReserved
      ? "1.5px dashed rgba(16, 185, 129, 0.4)"
      : "1px solid rgba(16, 185, 129, 0.2)",
  }}
                className={`glass-card  rounded-3xl p-4      flex flex-col bg-emerald-400/10 justify-between transition-all duration-300 ${
                  isSlotReserved
                    ? "opacity-85 hover:opacity-100"
      : "hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)]"
                }`}
              >
                <div >
                  {/* Top Bar: Slot Number, Category & Status */}
                  <div className="flex  flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-(--text-accent) font-bold text-xs">
                        0{project.id}
                      </span>
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-(--text-accent)">
                          {isSlotReserved ? (
                            <FiClock className="w-3.5 h-3.5" />
                          ) : (
                            <FiLayers className="w-3.5 h-3.5" />
                          )}
                          <span>{project.category}</span>
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
                        isSlotReserved
                          ? "bg-var(--bg-secondary) text-var(--text-muted) border-var(--card-border)"
                          : "bg-emerald-500/15 text-(--text-accent) border-emerald-500/30"
                      }`}
                    >
                      {!isSlotReserved && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
                      )}
                      <span>{project.status}</span>
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-md sm:text-xl font-bold text-var(--text-main) leading-snug">
                    {project.title}
                  </h3>
                 

                  {/* Description */}
                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-var(--text-muted)">
                    {project.description}
                  </p>
                </div>

                {/* Bottom: Tech Stack & Links */}
                <div className="mt-3 pt-4 border-t border-var(--card-border) space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-var(--bg-secondary) text-[var(--text-main)/85 border border-var(--card-border)"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {!isSlotReserved ? (
                    <div className="flex items-center gap-4 pt-1">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-(--text-accent) hover:text-emerald-300 transition-colors"
                        >
                          <FiExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-var(--text-muted) hover:text-var(--text-main) transition-colors"
                        >
                          <FiGithub className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 text-xs text-var(--text-muted)">
                      <FiFolder className="w-3.5 h-3.5 text-emerald-400" />
                      <span>
                        Replace this slot in{" "}
                        <code className="text-emerald-400">
                          src/data/projects.js
                        </code>{" "}
                        when your next flagship project is ready.
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}