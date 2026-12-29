"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import ImageSlider from "./ImageSlider";
import { Reveal, SectionHeader } from "./Reveal";

interface Project {
  title: string;
  category: string;
  year: string;
  desc: React.ReactNode;
  tech: string[];
  images: string[];
  codebase?: string;
}

const numbered = (path: string, count: number) => Array.from({ length: count }, (_, i) => `/projects/${path}${i + 1}.jpg`);

const FEATURED: Project[] = [
  {
    title: "Backend Sistem Informasi Management RT",
    category: "Backend System / Enterprise REST API",
    year: "2026",
    desc: <>Sistem otentikasi terproteksi JWT & otorisasi bertingkat (RBAC) untuk 5 peran pengguna (Ketua RT, Bendahara, Sekretaris, Satpam, Warga). Mengembangkan API Kas RT multi-rekening, otomatisasi iuran, E-Visitor / Buku Tamu pos ronda, aduan warga realtime, polling voting, serta <em>Nuclear Reset System</em> terisolasi transactional query.</>,
    tech: ["NestJS", "TypeScript", "Prisma ORM", "PostgreSQL", "JWT", "Swagger UI"],
    images: numbered("Management-RT/rt", 8),
    codebase: "https://github.com/ErzaPranata/Core-API-backend-rt",
  },
  {
    title: "Aplikasi Management Store / POS",
    category: "Desktop App / Point of Sale",
    year: "2026",
    desc: <>Aplikasi kasir & manajemen ritel berbasis Tauri. Dilengkapi keamanan RBAC, modul POS real-time dengan integrasi scanner barcode, antrean transaksi (Hold/Recall), pencetakan struk thermal otomatis, pencatatan akuntansi <em>data snapshotting</em>, serta dashboard analitik Recharts.</>,
    tech: ["React", "TypeScript", "Tauri", "SQLite", "Vite", "Recharts"],
    images: [
      "LoginScreen", "Dashboard", "MasterBarang", "DashboardLaporanKeuangan", "DashboardLaporanKeuangan2", "DashboardKasir",
      "OpenshiftKasir", "ContohInput", "Struk", "ReprintStruk", "TutupShiftKasir", "Laporan EOD", "LockLaci",
    ].map((name) => `/projects/App-POS-Cashier/${name}.jpg`),
    // Repo github.com/ErzaPranata/Management-Store-App belum publik (404); isi codebase setelah dibuka.
  },
  {
    title: "Analisa Komparatif MNB & MLR untuk Klasifikasi Hoax",
    category: "Tugas Akhir — Data / Text Mining",
    year: "2025",
    desc: <>Aplikasi klasifikasi hoax multi-kategori berbasis desktop. Berhasil mengumpulkan <strong>2.100+ data berita nasional</strong> via web scraping Python dari CNN, Kompas, Detik, & Turnbackhoax. Hasil akurasi algoritma Multinomial Naive Bayes mencapai <strong>79.29%</strong> dan Multinomial Logistic Regression <strong>77.14%</strong>.</>,
    tech: ["Python", "Web Scraping", "Scikit-Learn", "Preprocessing", "Text Mining"],
    images: numbered("TA/ta", 16),
  },
];

const OTHERS: Project[] = [
  {
    title: "Sistem Informasi IT Asset Management (ITAM)",
    category: "Fullstack Web App",
    year: "2026",
    desc: <>Aplikasi internal instansi pemerintah untuk mengelola siklus hidup aset TI dari hulu ke hilir: kontrak pengadaan, QC penerimaan, distribusi & mutasi, pemeliharaan, stock opname, hingga penghapusan aset. Dilengkapi otorisasi RBAC untuk 7 peran pengguna, pelacakan aset via <em>scan QR/barcode</em>, manajemen lisensi software, cetak dokumen BAST ke PDF, serta log aktivitas.</>,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Express.js", "Prisma ORM", "PostgreSQL", "Swagger UI"],
    // Simpan file di public/projects/ITAM, lalu daftarkan path-nya di sini, mis. "/projects/ITAM/itam1.jpg".
    images: [],
  },
  {
    title: "Pengamanan File Kriptografi Metode AES-128",
    category: "Kuliah Kerja Praktik",
    year: "2024",
    desc: <>Sistem keamanan berkas berbasis web untuk PT. Karunia Laut Sejahtera. Mengimplementasikan algoritma kriptografi kunci simetris AES-128 yang sukses mengeksekusi enkripsi & dekripsi file secara presisi dengan waktu pemrosesan ultra cepat <strong>0,36 detik</strong>.</>,
    tech: ["PHP", "SQL Database", "AES-128 Cryptography", "Web Security"],
    images: numbered("KKP/kkp", 14),
  },
  {
    title: "Personal Portfolio Website",
    category: "Website",
    year: "2026",
    desc: <>Situs web personal responsif sebagai wadah portofolio interaktif dan branding profesional. Mengintegrasikan galeri proyek, data riwayat interaktif, contact form langsung, serta optimasi SEO dan performa tinggi di berbagai perangkat.</>,
    tech: ["React", "Next.js", "Tailwind CSS", "TypeScript", "JavaScript"],
    images: ["/projects/personal-website/PersonalWebsite.jpg"],
    codebase: "https://github.com/erzapranata/personal-website",
  },
];

function ProjectInfo({ project }: { project: Project }) {
  return (
    <>
      <div className="project-meta"><span>{project.category}</span><span className="text-zinc-400">{project.year}</span></div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.desc}</p>
      <ul className="project-tech">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      {project.codebase && (
        <a href={project.codebase} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-small self-start mt-5" aria-label={`Codebase ${project.title}`}>Codebase</a>
      )}
    </>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="page-section">
      <SectionHeader subtitle="Technical Showcase" title="Featured Projects" />

      <div className="featured">
        <div>
          {FEATURED.map((p, i) => (
            // Proyek yang melewati garis tengah layar menentukan gambar di panel kanan
            <motion.article key={p.title} className="featured-step" onViewportEnter={() => setActive(i)} viewport={{ margin: "-50% 0px -50% 0px" }}>
              <div className={`featured-text ${i === active ? "" : "lg:opacity-30"}`}>
                <div className="featured-inline"><ImageSlider images={p.images} title={p.title} sizes="100vw" /></div>
                <ProjectInfo project={p} />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="featured-panel">
          {FEATURED.map((p, i) => (
            <div key={p.title} inert={i !== active} className={`featured-frame ${i === active ? "" : i < active ? "opacity-0 -translate-y-6" : "opacity-0 translate-y-6"}`}>
              <ImageSlider images={p.images} title={p.title} sizes="640px" />
            </div>
          ))}
        </div>
      </div>

      <div className="other-projects">
        {OTHERS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="h-full">
            <article className="card glow-card other-card">
              <div className="aspect-video mb-5"><ImageSlider images={p.images} title={p.title} sizes="(max-width: 1024px) 100vw, 360px" /></div>
              <ProjectInfo project={p} />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
