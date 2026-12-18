import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiArrowUpRight, FiCode } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Education", to: "/education" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // রাউট বদলালে মোবাইল মেনু অটোমেটিক বন্ধ হবে
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // স্ক্রল করলে ন্যাভবারের ব্যাকগ্রাউন্ড ও বর্ডার স্পষ্ট হবে
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={` fixed top-0 inset-x-0 z-50  w-full transition-all duration-300 backdrop-blur-md ${
        scrolled
          ? "bg-(--bg-primary)/90 border-b border-emerald-500/25 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
          : "bg-(--bg-primary)/65 border-b border-emerald-500/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="group flex items-center gap-3 focus:outline-none">
            <span className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/60 transition-all duration-300">
              <FiCode className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-bold tracking-tight text-var(--text-main) group-hover:text-emerald-500 transition-colors">
                Tanvir Hossen
              </span>
              <span className="block text-[11px] font-medium tracking-wider uppercase text-emerald-500/90">
                Full-Stack Dev
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2 px-2 py-1.5 rounded-2xl bg-var(--card-bg)"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/35 shadow-[0_0_20px_rgba(16,185,129,0.12)]"
                      : "text-var(--text-muted) hover:text-emerald-500 hover:bg-emerald-500/5 border border-transparent"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Controls (Theme Toggle + CTA) */}
          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-#07100D hover:bg-emerald-400 transition-all duration-200 shadow-[0_0_24px_rgba(16,185,129,0.22)]"
            >
              <span>Hire Me</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Controls (Theme Toggle + Hamburger) */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-var(--card-bg) border border-emerald-500/25 text-emerald-500 hover:bg-emerald-500/15 transition-colors cursor-pointer"
            >
              {isOpen ? (
                <FiX className="w-5 h-5" />
              ) : (
                <FiMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-420px opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-5 bg-var(--bg-secondary)/95 backdrop-blur-lg border-t border-var(--card-border) space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                    : "text-var(--text-muted) hover:bg-emerald-500/5 hover:text-emerald-500"
                }`
              }
            >
              <span>{item.label}</span>
              <FiArrowUpRight className="w-4 h-4 opacity-70" />
            </NavLink>
          ))}

          <div className="pt-2">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-emerald-500 text-emerald-base hover:bg-emerald-400 transition-colors"
            >
              <span>Hire Me</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}