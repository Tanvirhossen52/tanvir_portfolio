import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "../pages/Home";

const SECTION_ROUTES = {
  "/about": "about",
  "/education": "education",
  "/skills": "skills",
  "/projects": "projects",
  "/contact": "contact",
};

function scrollToSection(sectionId, behavior = "smooth") {
  if (!sectionId) return false;
  const el = document.getElementById(sectionId);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: "start" });
  return true;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const targetId = hash ? hash.replace("#", "") : SECTION_ROUTES[pathname];

    if (!targetId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const t1 = setTimeout(() => {
      if (!scrollToSection(targetId)) {
        const t2 = setTimeout(() => scrollToSection(targetId), 180);
        return () => clearTimeout(t2);
      }
    }, 60);

    return () => clearTimeout(t1);
  }, [pathname, hash]);

  return null;
}

export default function AppRouter({ theme, onToggleTheme }) {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route
          path="/"
          element={<Home theme={theme} onToggleTheme={onToggleTheme} />}
        />
        <Route
          path="/about"
          element={<Home theme={theme} onToggleTheme={onToggleTheme} />}
        />
        <Route
          path="/education"
          element={<Home theme={theme} onToggleTheme={onToggleTheme} />}
        />
        <Route
          path="/skills"
          element={<Home theme={theme} onToggleTheme={onToggleTheme} />}
        />
        <Route
          path="/projects"
          element={<Home theme={theme} onToggleTheme={onToggleTheme} />}
        />
        <Route
          path="/contact"
          element={<Home theme={theme} onToggleTheme={onToggleTheme} />}
        />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}