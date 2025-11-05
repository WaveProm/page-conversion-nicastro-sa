"use client";
import { useEffect, useRef } from "react";

export default function Auto({ message }) {
  if (!message) return null;

  const boxRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const inner = innerRef.current;
    if (!box || !inner) return;

    const dist = inner.scrollHeight - box.clientHeight;
    if (dist <= 0) return;

    let y = 0,
      raf,
      last = performance.now();
    const speed = 3;

    inner.style.willChange = "transform";

    const tick = (t) => {
      const dt = t - last;
      last = t;

      y -= (speed * dt) / 1000;
      if (y <= -dist) {
        y = -dist;
        inner.style.transform = `translate3d(0, ${y}px, 0)`;
        return;
      }

      inner.style.transform = `translate3d(0, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [message]);

  return (
    <div
      ref={boxRef}
      className="h-28 w-[336px] overflow-hidden whitespace-pre-wrap"
    >
      <div
        ref={innerRef}
        className="ml-4 mt-8 text-white/75 font-medium text-sm"
      >
        Votre projet : {message}
      </div>
    </div>
  );
}
