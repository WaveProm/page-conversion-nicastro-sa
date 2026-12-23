"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MarqueeTrack.module.css";

const evenCopiesToFill = (containerWidth, setWidth) => {
  const copies = Math.ceil((containerWidth * 2) / setWidth);
  return Math.max(2, copies + (copies % 2));
};

const MarqueeTrack = ({ children }) => {
  const trackRef = useRef(null);
  const setRef = useRef(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const container = trackRef.current.parentElement;
    const set = setRef.current;

    const observer = new ResizeObserver(() => {
      if (set.scrollWidth === 0) return;
      setCopies(evenCopiesToFill(container.clientWidth, set.scrollWidth));
    });
    observer.observe(container);
    observer.observe(set);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={trackRef} className={`flex w-max ${styles.track}`}>
      {Array.from({ length: copies }, (_, index) => (
        <div
          key={index}
          ref={index === 0 ? setRef : undefined}
          aria-hidden={index > 0 || undefined}
          className="flex shrink-0 items-center gap-8 pe-8 md:gap-10 md:pe-10"
        >
          {children}
        </div>
      ))}
    </div>
  );
};

export default MarqueeTrack;
