import React from "react";
import {
  FiBriefcase,
  FiClock,
  FiDownload,
  FiPlay,
  FiUser,
} from "react-icons/fi";

const highlights = [
  {
    icon: FiUser,
    title: "About Me",
    description: "My journey from industrial operations to web development.",
  },
  {
    icon: FiBriefcase,
    title: "My Work",
    description: "Full-stack projects, APIs, databases, and engineering approach.",
  },
  {
    icon: FiClock,
    title: "Quick Overview",
    description: "A short introduction to my skills and career goals.",
  },
];

export default function VideoResume() {
  return (
    <section
      id="video-resume"
      className="relative h-screen flex items-center py-4"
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
            Video Resume
          </div>

          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-(--text-main)">
            Meet Me in{" "}
            <span className="text-outline-emerald">Two Minutes</span>
          </h2>

          <p className="mt-2 text-sm text-(--text-muted) max-w-2xl leading-relaxed">
            A short introduction to my background, technical skills, and
            approach to building reliable full-stack applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Video player */}
          <article className="lg:col-span-6 rounded-3xl border border-(--card-border) bg-(--card-bg) backdrop-blur-xl p-3 sm:p-4">
            <div className="relative overflow-hidden rounded-xl border border-(--card-border) bg-black">
              <video
                controls
                preload="metadata"
                poster="/images/profile.jpg"
                aria-label="Tanvir Hossen video resume"
                className="w-full  aspect-video object-cover"
              >
                <source
                  src="/resume/Tanvir_Hossen_Video_Resume.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video element.
              </video>

              <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 text-white text-xs font-medium backdrop-blur-md">
                <FiPlay className="w-3.5 h-3.5 text-emerald-400" />
                Video Introduction
              </div>
            </div>
          </article>

          {/* Information card */}
          <article className="lg:col-span-6 rounded-3xl border border-(--card-border) bg-(--card-bg) backdrop-blur-xl p-4 sm:p-5 flex flex-col">
            <div className="pb-3 border-b border-(--card-border)">
              <h3 className="text-lg font-bold text-(--text-main)">
                What You Will Learn
              </h3>

              <p className="text-xs text-(--text-muted) mt-1 leading-relaxed">
                A concise overview of my professional journey and technical
                strengths.
              </p>
            </div>

            <div className="space-y-3 mt-3">
              {highlights.map(({ icon: Icon, title, description }) => (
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

            <a
              href="/resume/Tanvir_Hossen_Resume.pdf"
              download
              className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-[#07100d] hover:bg-emerald-400 transition-colors"
            >
              <FiDownload className="w-4 h-4" />
              Download Resume
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}