"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const PATHS_WITHOUT_OVERLAY = ["/", "/construction-metallique", "/depannage"];

export default function ContactOverlay() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);
  const IDLE_MS = 200;

  useEffect(() => {
    const onScroll = () => {
      setVisible(false);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setVisible(true);
      }, IDLE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timerRef.current);
    };
  }, []);

  if (PATHS_WITHOUT_OVERLAY.includes(pathname)) return null;

  return (
    <a
      href="tel:+41227962209"
      className={`fixed left-1/2 -translate-x-1/2 bottom-0 w-[90%] text-center md:bottom-5 z-10 text-sm font-light text-blakc bg-white backdrop-md min-w-fit md:w-auto py-2 px-8 my-4 rounded-xl transition-opacity ${
        visible ? "opacity-100" : "hidden"
      }`}
    >
      Des questions ? +41 22 796 22 09
    </a>
  );
}
