"use client";

import { useEffect, useState } from "react";

const navItems = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    
    const observers = sectionIds.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-20% 0px -60% 0px",
          threshold: 0,
        }
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.element);
      });
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <nav aria-label="Navigasi utama" className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl rounded-3xl border border-white/10 ${menuOpen ? "bg-[#0a0a0c]" : "bg-[#0a0a0c]/90"} md:bg-[#0a0a0c]/70 md:backdrop-blur-md px-5 py-2.5`}>
      <div className="flex items-center justify-between">
        <a href="#about" className="text-sm font-bold tracking-tight text-white py-2">ERZA<span className="text-purple-400">.</span></a>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors duration-200 ${activeSection === item.id ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href="/assets/CV-Erza.pdf" download="CV-Erza.pdf" className="text-xs font-medium px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white transition-colors">CV ↓</a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-white"
          >
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
              <path strokeLinecap="round" d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="md:hidden pt-2 pb-1 mt-2 border-t border-white/10">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className={`block py-3 text-sm ${activeSection === item.id ? "text-white" : "text-zinc-400"}`}>{item.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
