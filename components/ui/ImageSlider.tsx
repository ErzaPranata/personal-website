"use client";

import Image from "next/image";
import { useState } from "react";

interface ImageSliderProps {
  images: string[];
  title: string;
  sizes: string;
}

export default function ImageSlider({ images, title, sizes }: ImageSliderProps) {
  const [current, setCurrent] = useState(0);
  const count = images.length;
  const step = (by: number) => setCurrent((c) => (c + by + count) % count);

  if (count === 0) {
    return <div className="slider"><p className="text-xs text-zinc-400">Screenshot segera hadir</p></div>;
  }

  return (
    <div className="slider group/slider">
      {images.map((src, i) => {
        // Hanya gambar aktif dan tetangganya yang dimuat
        const distance = Math.min((i - current + count) % count, (current - i + count) % count);
        if (distance > 1) return null;
        return (
          <Image
            key={src}
            src={src}
            alt={`${title}, screenshot ${i + 1} dari ${count}`}
            aria-hidden={i !== current}
            fill
            sizes={sizes}
            className={`object-contain p-2 transition-opacity duration-300 ${i === current ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}

      {count > 1 && (
        <>
          <button type="button" onClick={() => step(-1)} aria-label={`Screenshot sebelumnya, ${title}`} className="slider-button left-3">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>
          </button>
          <button type="button" onClick={() => step(1)} aria-label={`Screenshot berikutnya, ${title}`} className="slider-button right-3">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
          </button>
          <span className="slider-count">{current + 1} / {count}</span>
        </>
      )}
    </div>
  );
}
