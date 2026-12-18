import React, { useState } from "react";
import {
  FiMapPin,
  FiBriefcase,
  FiMail,
  FiLinkedin,
  FiGithub,
  FiSend,
  FiCheckCircle,
} from "react-icons/fi";

const initialForm = {
  name: "",
  email: "",
  subject: "Full-Stack Developer Role",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please enter a brief message.";
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedMessage(
      `Thank you,${formData.name.trim()}. Your ${formData.subject} inquiry has been prepared for Tanvir Hossen.`
    );
    setFormData(initialForm);
    setErrors({});
  };

  return (
    <section id="contact" className="relative overflow-hidden py-4 sm:py-6 lg:py-10">
      <div
        aria-hidden="true"
        className="emerald-radial-glow pointer-events-none absolute top-1/4 -left-24 w-100 h-100 rounded-full blur-3xl opacity-65"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-(--text-main) leading-[1.15]">
            Let's Build{" "}
            <span className="text-outline-emerald">Reliable</span>{" "}
            <span className="text-emerald-400">Systems</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-(--text-muted) leading-relaxed">
            Available for full-stack software developer roles, engineering
            internships, and remote collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Info Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 pb-4 border-b border-(--card-border)">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/12 text-emerald-400 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot-glow" />
                <span>Open to Roles, Internships &amp; Remote</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-(--text-main) pt-1">
                Tanvir Hossen
              </h3>
              <p className="text-xs sm:text-sm text-(--text-muted) leading-relaxed">
                Full-Stack Web Developer building with React, TypeScript,
                Node.js, Express, and PostgreSQL.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                  <FiMapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Location
                  </div>
                  <div className="text-(--text-main) font-medium mt-0.5">
                    Saudi Arabia &bull; Remote Available
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                  <FiBriefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Focus
                  </div>
                  <div className="text-(--text-main) font-medium mt-0.5">
                    Software Developer Roles &amp; Internships / Remote
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                  <FiMail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Email
                  </div>
                  <a
                    href="mailto:tanvir.hossen.dev@example.com"
                    className="font-mono text-(--text-main) hover:text-emerald-400 transition-colors mt-0.5 block"
                  >
                    tanvir.hossen.dev@example.com
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-(--card-border) flex flex-wrap gap-2.5">
              <a
                href="https://www.linkedin.com/in/tanvir-hossen-dev"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-500/12 text-emerald-400 border border-emerald-500/35 hover:bg-emerald-500 hover:text-emerald-base transition-all"
              >
                <FiLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/tanvir-hossen-dev"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-(--bg-secondary) text-(--text-main) border border-(--card-border) hover:border-emerald-500/45 hover:text-emerald-400 transition-all"
              >
                <FiGithub className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8">
            {submittedMessage && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{submittedMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-(--text-main) mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-(--bg-secondary) text-(--text-main) border border-(--card-border) focus:outline-none focus:border-emerald-500"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-400 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-(--text-main) mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-(--bg-secondary) text-(--text-main) border border-(--card-border) focus:outline-none focus:border-emerald-500"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-400 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-(--text-main) mb-1.5">
                  Subject / Inquiry Type
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-[var(--bg-secondary)] text-[var(--text-main)] border border-[var(--card-border)] focus:outline-none focus:border-emerald-500"
                >
                  <option value="Full-Stack Developer Role">Full-Stack Developer Role</option>
                  <option value="Software Engineering Internship">Software Engineering Internship</option>
                  <option value="Remote / Freelance Collaboration">Remote / Freelance Collaboration</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-main)] mb-1.5">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share role details, timeline, or collaboration scope..."
                  className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-[var(--bg-secondary)] text-[var(--text-main)] border border-[var(--card-border)] focus:outline-none focus:border-emerald-500"
                />
                {errors.message && (
                  <p className="text-xs text-rose-400 mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 text-[#07100D] hover:bg-emerald-400 transition-all cursor-pointer"
              >
                <span>Send Message</span>
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}