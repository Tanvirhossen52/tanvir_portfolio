import React from "react";
import {
  FiAward,
  FiBookOpen,
  FiCalendar,
  FiCheckCircle,
  FiCode,
  FiLayers,
} from "react-icons/fi";

const educationData = [
  {
    status: "Ongoing",
    period: "2026 — Present",
    degree: "Next Level Web Development (Batch 8)",
    institution: "Programming Hero",
    type: "Full-Stack Specialization",
    icon: FiCode,
    description:
      "An intensive full-stack program focused on type-safe development, modular backend architecture, and relational database design.",
    highlights: [
      "TypeScript & modular Express.js APIs",
      "PostgreSQL, NeonDB & raw SQL",
      "Database normalization from 0NF to 3NF",
      "JWT authentication & role-based access",
    ],
  },
{
  status: "Completed",
  period: "Completed",
  gpa: "A+",
  degree: "Computer Application",
  institution: "Technical Training Institute",
  type: "Technical Course",
  icon: FiLayers,
  description:
    "Built foundational computer literacy, productivity, system operation, and practical troubleshooting skills.",
},
{
  status: "Completed",
  period: "Completed",
  gpa: "A-",
  degree: "Higher Secondary Certificate",
  institution: "Higher Secondary College",
  type: "Academic Qualification",
  icon: FiBookOpen,
  description:
    "Established analytical discipline, structured study habits, and a strong academic foundation.",
},
];

export default function Education() {
  const currentEducation = educationData[0];
  const completedEducation = educationData.slice(1);
  const CurrentIcon = currentEducation.icon;

  return (
    <section
      id="education"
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
            Academic & Training
          </div>

          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-(--text-main)">
            Education &{" "}
            <span className="text-outline-emerald">Continuous</span>{" "}
            <span className="text-(--text-accent)">Learning</span>
          </h2>

          <p className="mt-2 text-sm text-(--text-muted) max-w-2xl leading-relaxed">
            A structured progression from academic study and computer
            fundamentals to specialized full-stack web engineering.
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Current education */}
          <article className="lg:col-span-7 rounded-3xl border border-(--card-border) bg-(--card-bg) backdrop-blur-xl p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-(--card-border)">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                  <CurrentIcon className="w-4 h-4" />
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <FiAward className="w-3.5 h-3.5" />
                    {currentEducation.type}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-(--text-main) mt-1">
                    {currentEducation.degree}
                  </h3>

                  <p className="text-xs text-(--text-muted) mt-0.5">
                    {currentEducation.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border border-(--card-border) bg-(--bg-secondary) text-(--text-muted)">
                  <FiCalendar className="w-3.5 h-3.5 text-emerald-500" />
                  {currentEducation.period}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/35">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
                  Ongoing
                </span>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-(--text-muted)">
              {currentEducation.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 pt-4 border-t border-(--card-border)">
              {currentEducation.highlights.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2 text-xs sm:text-sm text-(--text-main)"
                >
                  <FiCheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Completed education */}
          <article className="lg:col-span-5 rounded-3xl border border-(--card-border) bg-(--card-bg) backdrop-blur-xl p-4 sm:p-5">
            <div className="flex items-center justify-between pb-3 border-b border-(--card-border)">
              <h3 className="text-lg font-bold text-(--text-main)">
                Completed Education
              </h3>

              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                2 Qualifications
              </span>
            </div>

            <div className="space-y-3 mt-3">
              {completedEducation.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.degree}
                    className="rounded-2xl border border-(--card-border) bg-emerald-500/5 p-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-(--text-main)">
                            {item.degree}
                          </h4>
                              <span className="inline-flex items-center px-2 py-1 rounded-lg text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
    GPA: {item.gpa}
  </span>
                          
                        </div>

                        <p className="text-xs text-(--text-muted) mt-0.5">
                          {item.institution}
                        </p>

                        <p className="text-xs text-(--text-muted) leading-relaxed mt-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}