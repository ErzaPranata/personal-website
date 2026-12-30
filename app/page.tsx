"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { motion, useScroll } from "framer-motion";
import Navbar from "../components/ui/Navbar";
import Hero from "../components/ui/Hero";
import Projects from "../components/ui/Projects";
import SmoothScroll from "../components/ui/SmoothScroll";
import { Reveal, SectionHeader } from "../components/ui/Reveal";

// three.js besar: muat di bundle terpisah setelah halaman tampil, tanpa SSR (butuh WebGL/window)
const Background3D = dynamic(() => import("../components/ui/Background3D"), { ssr: false });
const subscribeNoop = () => () => {};

const EDUCATION = [
  { school: "Universitas Budi Luhur", detail: "S1 Teknik Informatika, IPK 3.76 / 4.00", period: "2021 — 2025", certificate: "/assets/ERZA-PRANATA-RAMADHAN.pdf" },
  { school: "SMAN 5 Kota Tangerang Selatan", detail: "IPS / High School", period: "2018 — 2021" },
];

const SKILLS = [
  {
    title: "Web & Backend",
    desc: "Arsitektur web modern, sistem backend terproteksi JWT/RBAC, hingga pembuatan desktop app.",
    groups: [
      { label: "Frameworks & Stack", items: ["Next.js", "React", "Node.js", "NestJS", "Prisma", "Tauri", "Laravel", "Tailwind"] },
      { label: "Database & API", items: ["PostgreSQL", "MySQL", "SQLite", "Swagger"] },
    ],
  },
  {
    title: "Data & Security",
    desc: "Ekstraksi data via web scraping Python, klasifikasi hoax ML, serta enkripsi kriptografi file.",
    groups: [
      { label: "Core Competencies", items: ["Machine Learning", "Text Mining", "Web Scraping", "Data Analysis"] },
      { label: "Security & Libraries", items: ["Scikit-Learn", "AES-128", "Web Security"] },
    ],
  },
  {
    title: "Languages & Tools",
    desc: "Penguasaan bahasa pemrograman multi-paradigma serta software produktivitas, dan desain grafis.",
    groups: [
      { label: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript", "PHP", "HTML", "CSS", "C/C++"] },
      { label: "Office & Creative Tools", items: ["VS Code", "MS Office", "Canva & Figma"] },
    ],
  },
];

// Garis dari pusat satu dot ke dot berikutnya; penuh tepat saat dot berikutnya menyala (60% tinggi layar)
function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  return (
    <div ref={ref} className="timeline-line" aria-hidden="true">
      <motion.div className="timeline-progress reveal" style={{ scaleY: scrollYProgress }} />
    </div>
  );
}

export default function Home() {
  const [formStatus, setFormStatus] = useState<"IDLE" | "LOADING" | "SUCCESS" | "ERROR">("IDLE");
  const [copied, setCopied] = useState(false);
  // true hanya di client (false saat SSR/hydration) tanpa setState di effect; dipakai untuk createPortal ke document.body
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  // MotionValue: progress bar update tanpa re-render seluruh halaman tiap scroll
  const { scrollYProgress } = useScroll();

  const handleSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("LOADING");
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("https://formspree.io/f/xaqgnnbg", {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        setFormStatus("SUCCESS");
        form.reset();
        setTimeout(() => setFormStatus("IDLE"), 4000);
      } else {
        setFormStatus("ERROR");
        setTimeout(() => setFormStatus("IDLE"), 4000);
      }
    } catch {
      setFormStatus("ERROR");
      setTimeout(() => setFormStatus("IDLE"), 4000);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("erzapranataramadhan@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Satu listener untuk semua kartu: posisi kursor dikirim ke CSS sebagai variabel
  const handleGlow = (e: React.PointerEvent) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>(".glow-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#030303] text-zinc-100 selection:bg-brand-purple/30 relative w-full overflow-clip">

        <Background3D />
        <div className="hero-beam" aria-hidden="true" />
        <motion.div
          className="fixed top-0 left-0 w-full h-[2px] origin-left bg-purple-500 z-[9999]"
          style={{ scaleX: scrollYProgress }}
        />
        <Navbar />

        <main className="main-wrapper" onPointerMove={handleGlow}>

          <section id="about" className="hero-section">
            <Hero />
          </section>

          <Projects />

          {/* ================= EDUCATION SECTION ================= */}
          <section id="education" className="page-section">
            <SectionHeader subtitle="Academic Background" title="Education" />
            <ol className="timeline">
              {EDUCATION.map((item, i) => (
                <li key={item.school} className="timeline-item">
                  {i < EDUCATION.length - 1 && <TimelineLine />}
                  <motion.span
                    className="timeline-node reveal"
                    initial={{ opacity: 0.25 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "0px 0px -40% 0px" }} transition={{ duration: 0.4 }}
                    aria-hidden="true"
                  />
                  <Reveal className="timeline-row">
                    <span className="text-sm text-zinc-400 whitespace-nowrap">{item.period}</span>
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-white">{item.school}</h3>
                      <p className="text-sm text-zinc-300 mt-1">{item.detail}</p>
                      {item.certificate && (
                        <div className="flex flex-wrap gap-3 mt-4">
                          <a href={item.certificate} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-small">Sertifikat Basic Computer Algorithm Competency (2023)</a>
                          <a href="https://s.id/erzapranata" target="_blank" rel="noopener noreferrer" className="btn-secondary btn-small">Sertifikasi Lainnya</a>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </section>

          {/* ================= EXPERIENCE SECTION ================= */}
          <section id="experience" className="page-section">
            <SectionHeader subtitle="Leadership & Society" title="Featured Experience" />
            <Reveal>
              <div className="card glow-card experience-card">
                <div className="exp-sidebar">
                  <p className="text-sm text-purple-300">Kuliah Kerja Nyata, 2025</p>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mt-2 tracking-tight">Hubungan Masyarakat</h3>
                  <p className="text-zinc-400 text-sm mt-1.5">Desa Dangdang, Cisauk</p>
                  <ul className="exp-tags">
                    <li>Public Relations</li>
                    <li>Event Mobilization</li>
                    <li>Content Management</li>
                  </ul>
                </div>
                <ul className="exp-list">
                  <li>Berperan aktif dalam diskusi tim terkait pemecahan masalah pada kegiatan Kuliah Kerja Nyata.</li>
                  <li>Membangun dan merawat hubungan baik dengan berbagai pemangku kepentingan, termasuk penanggung jawab desa, dosen pembimbing dan masyarakat umum.</li>
                  <li>Menjalin kerja sama dengan Pengelola Bank Sampah Budi Luhur untuk mengadakan seminar <strong>“Pengenalan Bank Sampah”</strong> di Kantor Desa Dangdang.</li>
                  <li>Memobilisasi <strong>30 Ibu-ibu PKK</strong> Desa Dangdang sebagai audiens pemaparan materi <strong>“Pengenalan Bank Sampah”</strong> di Posyandu Rambutan.</li>
                  <li>Mendokumentasikan, mengedit, dan mengunggah keseluruhan kegiatan Kuliah Kerja Nyata di Instagram resmi kelompok.</li>
                </ul>
              </div>
            </Reveal>
          </section>

          {/* ================= SKILLS SECTION ================= */}
          <section id="skills" className="page-section">
            <SectionHeader subtitle="Toolbelt" title="Skills & Capabilities" />
            <div className="skills-grid">
              {SKILLS.map((skill, i) => (
                <Reveal key={skill.title} delay={i * 0.08} className="h-full">
                  <div className="card glow-card h-full p-6 lg:p-7">
                    <h3 className="text-base font-semibold text-white">{skill.title}</h3>
                    <p className="text-sm text-zinc-300 leading-relaxed mt-2">{skill.desc}</p>
                    {skill.groups.map((group) => (
                      <div key={group.label} className="mt-5">
                        <h4 className="text-xs text-zinc-400 mb-2">{group.label}</h4>
                        <ul className="flex flex-wrap gap-2">{group.items.map((item) => <li key={item} className="pill">{item}</li>)}</ul>
                      </div>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ================= CONTACT SECTION & FOOTER ================= */}
          <section id="contact" className="contact-section">
            {mounted && createPortal(
              <div className="fixed top-5 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
                {formStatus === "SUCCESS" && (
                  <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-5 py-3.5 rounded-xl shadow-2xl backdrop-blur-md animate-[slide-in_0.3s_ease-out] pointer-events-auto">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                    <span className="text-xs font-mono font-medium tracking-wide">✓ Pesan sukses dikirim! Erza akan segera merespon.</span>
                  </div>
                )}
                {formStatus === "ERROR" && (
                  <div className="flex items-center gap-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 px-5 py-3.5 rounded-xl shadow-2xl backdrop-blur-md animate-[slide-in_0.3s_ease-out] pointer-events-auto">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse flex-shrink-0" />
                    <span className="text-xs font-mono font-medium tracking-wide">⚠️ Gagal mengirim. Coba lagi atau kirim lewat email.</span>
                  </div>
                )}
              </div>,
              document.body
            )}

            <div className="contact-grid">
              <div>
                <SectionHeader subtitle={<span className="status-badge"><span className="status-dot" aria-hidden="true" />Available For Opportunities</span>} title="Get In Touch!" />
                <Reveal>
                  <p className="contact-intro">Hubungi langsung untuk peluang karir atau diskusi proyek di:</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a href="mailto:erzapranataramadhan@gmail.com" className="text-white hover:text-purple-300 underline underline-offset-4 decoration-white/20 text-sm md:text-base break-all">erzapranataramadhan@gmail.com</a>
                    <button type="button" onClick={handleCopyEmail} className="btn-secondary btn-small">{copied ? "Copied!" : "Copy"}</button>
                  </div>
                  <div className="social-links">
                <a href="https://github.com/erzapranata" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub Profile">
                  <svg className="w-5 h-5 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="https://linkedin.com/in/erzapranata" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn Profile">
                  <svg className="w-5 h-5 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.762-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://instagram.com/erzapranata" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram Profile">
                  <svg className="w-5 h-5 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
                </Reveal>
              </div>

              <Reveal delay={0.1}>
                <form onSubmit={handleSubmitForm} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="form-label">Nama<input type="text" name="name" autoComplete="name" required className="form-input" /></label>
                    <label className="form-label">Email<input type="email" name="email" autoComplete="email" required className="form-input" /></label>
                  </div>
                  <label className="form-label">Pesan<textarea name="message" placeholder="Pesan atau tawaran posisi pekerjaan..." rows={5} required className="form-input resize-none" /></label>
                  <button type="submit" disabled={formStatus === "LOADING"} className="btn-primary w-full">
                    {formStatus === "LOADING" ? "Sedang Mengirim..." : "Kirim Pesan"}
                  </button>
                </form>
              </Reveal>
            </div>

            <footer className="footer">
              <div className="horizon" aria-hidden="true" />
              <p className="text-xs text-zinc-400 relative">&copy; 2026 Erza Pranata Ramadhan. All rights reserved.</p>
            </footer>
          </section>

        </main>
      </div>
    </SmoothScroll>
  );
}