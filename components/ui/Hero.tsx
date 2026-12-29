"use client";
import Image from "next/image";
import RotatingText from "./RotatingText";

const SYMBOLS = [
  { text: "</>", className: "top-[4%] left-[52%]" },
  { text: "{ }", className: "top-[16%] -left-[8%]" },
  { text: "01", className: "bottom-[14%] left-[56%]" },
  { text: "=>", className: "top-[58%] -left-[10%]" },
  { text: "[ ]", className: "top-[30%] -right-[9%]" },
  { text: "&&", className: "bottom-[8%] -right-[7%]" },
];

const METRICS = [
  { value: "3.76", label: "IPK S1" },
  { value: "2.100+", label: "Data berita" },
  { value: "0,36 dtk", label: "Enkripsi AES" },
];

// Animasi hero murni CSS (kelas "rise") agar teks utama tampil tanpa menunggu JavaScript
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

function HeroWord({ children, index, className = "" }: { children: string; index: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.12em]">
      <span className={`rise-word ${className}`} style={delay(index * 0.07)}>{children}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <div className="hero-wrapper">
      <div className="hidden lg:block absolute inset-0" aria-hidden="true">
        {SYMBOLS.map((s, i) => (
          <span key={s.text} className={`hero-symbol ${s.className}`} style={{ animationDelay: `${i * -1.3}s` }}>{s.text}</span>
        ))}
      </div>

      <div className="hero-content">
        <p className="hero-status-badge rise">S1 Teknik Informatika, Universitas Budi Luhur</p>

        <h1 className="hero-title">
          <HeroWord index={0}>Hi,</HeroWord> <HeroWord index={1}>I&apos;m</HeroWord>{" "}
          <HeroWord index={2} className="hero-title-accent">Erza</HeroWord>{" "}
          <HeroWord index={3} className="hero-title-accent">Pranata.</HeroWord>
        </h1>
        <div className="mt-5 rise" style={delay(0.25)}>
          <p className="hero-subtitle">Interested in</p>
          <div className="text-2xl sm:text-3xl md:text-4xl mt-1.5"><RotatingText /></div>
        </div>

        <p className="hero-desc rise" style={delay(0.32)}>
          Lulusan S1 Teknik Informatika yang memiliki minat kuat pada bidang pengembangan web, backend developer, keamanan siber, analisis data dan desain grafis. Berpengalaman merancang aplikasi yang aman dan efisien melalui berbagai proyek nyata. Berbekal kemampuan belajar cepat dan dedikasi tinggi, saya siap berkontribusi menciptakan solusi teknologi yang bermanfaat bagi pertumbuhan perusahaan.
        </p>

        <div className="hero-actions rise" style={delay(0.4)}>
          <a href="#projects" className="btn-primary">Lihat Proyek</a>
          <a href="/assets/CV-Erza.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">Resume PDF</a>
        </div>
      </div>

      <div className="hero-visual rise" style={delay(0.2)}>
        <div className="hero-photo-frame">
          <Image src="/assets/PP.jpg" alt="Erza Pranata Ramadhan" fill loading="eager" sizes="280px" className="hero-photo-img" />
        </div>
        <dl className="hero-metrics">
          {METRICS.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end">
              <dt className="text-[11px] text-zinc-400 mt-1">{m.label}</dt>
              <dd className="text-lg font-semibold text-white tracking-tight whitespace-nowrap">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
