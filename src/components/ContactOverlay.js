"use client";

import { useState, useEffect, useRef } from "react";

export default function ContactOverlay() {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef(null);
  const IDLE_MS = 100;

  useEffect(() => {
    const onScroll = (e) => {
      setVisible(false);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setVisible(true), IDLE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <a
      className={`
        fixed 
        left-1/2 -translate-x-1/2 
        bottom-5 z-10 
        text-sm font-medium text-black
      bg-white min-w-fit w-auto py-2 px-8 my-4 rounded-xl
      transition-opacity
        ${visible ? "opacity-100" : "opacity-0"}`}
    >
      Des questions ? 📞{" "}
      <span href="tel:+41227962209" className="text-blue-600 underline">
        +41 22 796 22 09
      </span>
    </a>
  );
}
