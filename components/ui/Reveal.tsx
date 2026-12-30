"use client";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

// Kelas "reveal" dipaksa tampil oleh globals.css saat prefers-reduced-motion aktif
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// Judul muncul per kata dari bawah garis potong
export function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.span initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ staggerChildren: 0.06 }}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="inline-block overflow-hidden align-bottom pb-[0.12em]">
            <motion.span
              className={`reveal inline-block ${className}`}
              variants={{ hidden: { y: "110%" }, visible: { y: 0, transition: { duration: 0.5, ease: EASE } } }}
            >
              {word}
            </motion.span>
          </span>
        </span>
      ))}
    </motion.span>
  );
}

export function SectionHeader({ subtitle, title }: { subtitle: React.ReactNode; title: string }) {
  return (
    <div className="section-header">
      <Reveal className="section-subtitle">{subtitle}</Reveal>
      <h2 className="section-title"><Words text={title} /></h2>
    </div>
  );
}
