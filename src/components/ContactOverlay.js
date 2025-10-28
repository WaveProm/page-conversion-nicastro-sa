"use client";

import { useState, useEffect, useRef } from "react";

export default function ContactOverlay() {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef(null);
  const IDLE_MS = 200;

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
      href="tel:+41227962209"
      className={`fixed left-1/2 -translate-x-1/2 bottom-0 w-[90%] text-center md:bottom-5 z-10 text-sm font-medium text-white bg-black/90 backdrop-md md:text-black md:bg-white min-w-fit md:w-auto py-2 px-8 my-4 rounded-xl transition-opacity ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      Des questions ? 📞{" "}
      <span className="text-blue-600 underline">+41 22 796 22 09</span>
    </a>
  );
}
