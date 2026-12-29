"use client";

import { useEffect, useState } from "react";

const words = ["Web Developer", "Backend Developer", "Cyber Security", "Data Analyst", "Web Designer", "Graphic Design"];

export default function RotatingText() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        
        if (currentText === word) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  // Ketikan disembunyikan dari pembaca layar dan diganti teks tetap saat reduced motion
  return (
    <span className="inline-flex items-center select-none leading-tight pb-2 font-bold">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-500 min-h-[1em] inline-block py-1">
        <span className="motion-reduce:hidden">{currentText === "" ? "\u00A0" : currentText}</span>
        <span className="hidden motion-reduce:inline">{words[0]}</span>
      </span>
      <span aria-hidden="true" className="ml-1 w-[2.5px] h-[22px] sm:h-[30px] bg-purple-500 animate-[pulse_0.8s_infinite] motion-reduce:hidden inline-block align-middle" />
    </span>
  );
}
