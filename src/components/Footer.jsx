import React from "react";
import { FiLinkedin, FiGithub, FiMail } from "react-icons/fi";

const quickLinks = [
  { href: "#about", label: "#about" },
  { href: "#education", label: "#education" },
  { href: "#skills", label: "#skills" },
  { href: "#projects", label: "#projects" },
  { href: "#contact", label: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-var(--card-border) bg-var(--bg-secondary) py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Brand Identity */}
          <div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-var(--text-main)"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 status-dot-glow" />
              <span>Tanvir Hossen</span>
              <span className="text-emerald-400 font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25">
                DEV
              </span>
            </a>
            <p className="text-xs text-var(--text-muted) mt-1.5">
              Full-Stack Web Developer &bull; React, TypeScript, Node.js,
              Express &amp; PostgreSQL
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Quick Links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs sm:text-sm font-medium text-var(--text-muted) hover:text-emerald-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.linkedin.com/in/tanvir-hossen-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-var(--text-muted) hover:text-emerald-400 transition-colors"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/tanvir-hossen-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-var(--text-muted) hover:text-emerald-400 transition-colors"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="mailto:tanvir.hossen.dev@example.com"
              aria-label="Email"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-var(--text-muted) hover:text-emerald-400 transition-colors"
            >
              <FiMail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-(--card-border) flex flex-wrap items-center justify-between gap-4 text-xs text-var(--text-muted)">
          <p>&copy; 2026 Tanvir Hossen. All rights reserved.</p>
          <p>Dark Emerald Glassmorphism • Full-Stack Portfolio</p>
        </div>
      </div>
    </footer>
  );
}