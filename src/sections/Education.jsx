import React from "react";
import {
  FiBookOpen,
  FiCode,
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiLayers,
} from "react-icons/fi";

const educationData = [
  {
    id: 1,
    status: "Ongoing",
    period: "2026 — Present",
    degree: "Next Level Web Development (Batch 8)",
    institution: "Programming Hero",
    type: "Full-Stack Specialization",
    icon: FiCode,
    description:
      "Intensive full-stack web engineering program focused on type-safe development, modular backend architecture, and relational database design.",
    highlights: [
      "TypeScript & modular Express.js REST API architecture",
      "PostgreSQL, NeonDB & raw SQL query optimization",
      "Database normalization (0NF to 3NF) & ERD modeling",
      "JWT authentication & role-based access control",
    ],
  },
  {
    id: 2,
    status: "Completed",
    period: "Completed",
    degree: "Computer Application",
    institution: "Technical Training Institute",
    type: "Technical Course",
    icon: FiLayers,
    description:
      "Built foundational computer literacy, structured office productivity, system operation workflows, and practical everyday troubleshooting.",
    highlights: [
      "Operating system fundamentals, utilities & file management",
      "Structured documentation, spreadsheets & data organization",
      "Basic networking & hands-on system troubleshooting",
    ],
  },
  {
    id: 3,
    status: "Completed",
    period: "Completed",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Higher Secondary College • Education Board",
    type: "Academic Qualification",
    icon: FiBookOpen,
    description:
      "Completed higher secondary education, establishing analytical discipline, structured study habits, and a solid academic foundation.",
    highlights: [
      "Analytical & structured problem-solving foundation",
      "Disciplined learning habits carried into technical training",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden py-16  py-4 sm:py-6 lg:py-10"
    >
      {/* Subtle Ambient Emerald Radial Glow */}
      <div
        aria-hidden="true"
        className="emerald-radial-glow pointer-events-none absolute top-1/3 -right-24 w-[400px] h-[400px] rounded-full blur-3xl opacity-65"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[11px] sm:text-xs font-semibold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
            <span>Academic & Training</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--text-main)] leading-[1.15]">
            Education &{" "}
            <span className="text-outline-emerald">Continuous</span>{" "}
            <span className="text-emerald-500">Learning</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            A structured progression from higher secondary academics and
            practical computer application fundamentals to specialized
            full-stack web engineering.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-6 sm:space-y-8">
          {educationData.map((item, idx) => {
            const Icon = item.icon;
            const isOngoing = item.status === "Ongoing";
            const isLast = idx === educationData.length - 1;

            return (
              <div key={item.id} className="relative sm:pl-16 group">
                {/* Timeline Connector Line */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute left-6 top-16 -bottom-8 w-px bg-gradient-to-b from-emerald-500/50 to-emerald-500/15"
                  />
                )}

                {/* Timeline Node */}
                <div
                  className={`hidden sm:flex absolute left-0 top-6 w-12 h-12 rounded-2xl items-center justify-center border transition-all duration-300 ${
                    isOngoing
                      ? "bg-emerald-500/15 border-emerald-400/60 text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.22)]"
                      : "bg-[var(--card-bg)] border-[var(--card-border)] text-emerald-400/90 group-hover:border-emerald-500/45"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Education Glass Card */}
                <article className="glass-card rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500">
                        <FiAward className="w-3.5 h-3.5" />
                        <span>{item.type}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)] leading-snug">
                        {item.degree}
                      </h3>

                      <p className="text-sm font-medium text-[var(--text-muted)]">
                        {item.institution}
                      </p>
                    </div>

                    {/* Period & Status Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--card-border)] text-[var(--text-muted)]">
                        <FiCalendar className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{item.period}</span>
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                          isOngoing
                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35"
                            : "bg-emerald-500/5 text-[var(--text-muted)] border-[var(--card-border)]"
                        }`}
                      >
                        {isOngoing && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
                        )}
                        <span>{item.status}</span>
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)] mb-5 max-w-3xl">
                    {item.description}
                  </p>

                  {/* Check-Marked Highlights */}
                  <div className="pt-4 border-t border-[var(--card-border)] grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {item.highlights.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-main)]/90"
                      >
                        <FiCheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}