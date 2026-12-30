"use client";

import { useEffect, useState } from "react";

// icon: isi atribut "d" pada SVG garis 24x24
const navItems = [
  { label: "About", id: "about", icon: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" },
  { label: "Projects", id: "projects", icon: "m12 3 9 5-9 5-9-5 9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5" },
  { label: "Education", id: "education", icon: "m12 4 10 5-10 5L2 9l10-5ZM6 11.5V17c3 3 9 3 12 0v-5.5M22 9v6" },
  { label: "Experience", id: "experience", icon: "M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h7M14 13h7M10 11.5h4v3h-4z" },
  { label: "Skills", id: "skills", icon: "m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16" },
  { label: "Contact", id: "contact", icon: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3.5 7l8.5 6 8.5-6" },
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

  const activeIndex = navItems.findIndex((item) => item.id === activeSection);

  const links = navItems.map((item) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      onClick={() => setMenuOpen(false)}
      aria-current={activeSection === item.id ? "location" : undefined}
      className="nav-link"
    >
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
        <path d={item.icon} />
      </svg>
      {item.label}
    </a>
  ));

  return (
    <nav aria-label="Navigasi utama" className={`navbar ${menuOpen ? "bg-[#0a0a0c]" : "bg-[#0a0a0c]/90"} md:bg-[#0a0a0c]/80`}>
      <div className="flex items-center justify-between h-14 md:h-[72px]">
        <a href="#about" className="nav-brand">
          <span className="nav-brand-name">ERZA<span className="md:hidden lg:inline"> PRANATA</span></span>
          <span className="hidden lg:block text-[11px] text-zinc-400 mt-1">SOFTWARE ENGINEER</span>
        </a>

        <div className="nav-links">
          <span className="nav-beam" style={{ transform: `translateX(${activeIndex * 100}%)` }} aria-hidden="true" />
          {links}
        </div>

        <div className="flex items-center gap-2 md:pl-3 lg:pl-5">
          <a href="/assets/CV-Erza.pdf" download="CV-Erza.pdf" className="nav-cv">CV ↓</a>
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
        <div id="mobile-menu" className="md:hidden grid grid-cols-3 gap-y-1 py-2 border-t border-white/10">{links}</div>
      )}
    </nav>
  );
}
