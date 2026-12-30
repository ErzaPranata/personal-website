"use client";

import { useEffect, useRef, useState } from "react";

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
  const visibleSection = useRef("about");
  // Tujuan klik menu selama halaman masih menggulir: section yang hanya dilewati tidak menggeser sorot
  const scrollTarget = useRef<string | null>(null);

  const goTo = (id: string) => {
    setMenuOpen(false);
    setActiveSection(id);
    scrollTarget.current = visibleSection.current === id ? null : id;
  };

  // Pengunjung menggulir sendiri di tengah jalan: kembali ikuti section yang terlihat
  useEffect(() => {
    const release = () => {
      if (!scrollTarget.current) return;
      scrollTarget.current = null;
      setActiveSection(visibleSection.current);
    };
    const events = ["wheel", "pointerdown", "keydown"];
    events.forEach((name) => window.addEventListener(name, release, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, release));
  }, []);

  useEffect(() => {
    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) inView.add(target.id);
          else inView.delete(target.id);
        });
        // Dua section bisa terlihat bersamaan: pilih yang teratas (urutan menu sama dengan urutan halaman)
        const current = navItems.find((item) => inView.has(item.id))?.id;
        if (!current) return;
        visibleSection.current = current;
        if (scrollTarget.current && scrollTarget.current !== current) return;
        scrollTarget.current = null;
        setActiveSection(current);
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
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
      onClick={() => goTo(item.id)}
      aria-current={activeSection === item.id ? "location" : undefined}
      className="nav-link"
    >
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
        <path d={item.icon} />
      </svg>
      <span className="nav-dot" aria-hidden="true" />
      {item.label}
    </a>
  ));

  return (
    <nav aria-label="Navigasi utama" className={`navbar ${menuOpen ? "bg-[#18181c]" : "bg-[#18181c]/95"} md:bg-[#18181c]/85`}>
      <div className="flex items-center justify-between h-14">
        <a href="#about" className="nav-brand">Erza Pranata</a>

        <div className="nav-links">
          <span className="nav-hump" style={{ transform: `translateX(${activeIndex * 100}%)` }} aria-hidden="true">
            <svg viewBox="0 0 130 56" preserveAspectRatio="none" fill="#060608" stroke="currentColor" strokeWidth={2}>
              <path d="M0 55C10 55 13 49 15 40L19 24C22 10 30 3 44 3H86C100 3 108 10 111 24L115 40C117 49 120 55 130 55" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
          {links}
        </div>

        <div className="flex items-center gap-2">
          <a href="/assets/CV-Erza.pdf" download="CV-Erza.pdf" className="nav-cv">
            Download CV
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path className="nav-cv-arrow" d="M12 4v11M7 10.5l5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
          </a>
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
