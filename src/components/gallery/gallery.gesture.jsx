"use client";

import { useEffect, useRef, useState } from "react";

const SWIPE_DISTANCE = 80;
const JITTER = 0;

export default function GalleryGesture({ children, onDismiss }) {
  const modeRef = useRef("idle");
  const draggingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });
  const translateXRef = useRef(0);

  const [translateX, setTranslateX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);

  useEffect(() => {
    translateXRef.current = translateX;
  }, [translateX]);

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    startRef.current = { x: touch.clientX, y: touch.clientY };
    modeRef.current = "idle";
    draggingRef.current = true;
    setDragging(false);
    setIsDismissing(false);
    setTranslateX(0);
  };

  useEffect(() => {
    const handleTouchMove = (event) => {
      if (!draggingRef.current) return;

      const touch = event.touches[0];
      const dx = touch.clientX - startRef.current.x;
      const dy = touch.clientY - startRef.current.y;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (modeRef.current === "idle") {
        if (absX < JITTER && absY < JITTER) {
          return;
        }

        if (absY > absX) {
          modeRef.current = "scroll";
          return;
        }

        if (dx > 0) {
          modeRef.current = "swipe";
          setDragging(true);
        } else {
          modeRef.current = "scroll";
          return;
        }
      }

      if (modeRef.current === "scroll") {
        return;
      }
      event.preventDefault();
      event.stopPropagation();

      const clampedDx = Math.max(0, dx);
      setTranslateX(clampedDx);
    };

    const handleTouchEnd = () => {
      if (!draggingRef.current) return;

      const isSwipe = modeRef.current === "swipe";
      draggingRef.current = false;

      if (!isSwipe) {
        modeRef.current = "idle";
        setDragging(false);
        setIsDismissing(false);
        setTranslateX(0);
        return;
      }

      const distance = translateXRef.current;
      const shouldDismiss = distance > SWIPE_DISTANCE;

      if (shouldDismiss && typeof onDismiss === "function") {
        setDragging(false);
        setIsDismissing(true);

        const viewportWidth =
          typeof window !== "undefined" ? window.innerWidth : 600;

        setTranslateX(Math.max(viewportWidth, distance + 50));
      } else {
        setIsDismissing(false);
        setTranslateX(0);
        setDragging(false);
      }

      modeRef.current = "idle";
    };

    document.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });
    document.addEventListener("touchend", handleTouchEnd);
    document.addEventListener("touchcancel", handleTouchEnd);

    return () => {
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, [onDismiss]);

  const handleTransitionEnd = (event) => {
    if (event.propertyName !== "transform") return;
    if (!isDismissing) return;
    if (typeof onDismiss !== "function") return;
    onDismiss();
  };

  const style = {
    transform: `translate3d(${translateX}px, 0, 0)`,
    transition: dragging
      ? "none"
      : isDismissing
      ? "transform 100ms ease-in"
      : "transform 300ms ease-in",
    touchAction: "pan-y",
  };

  return (
    <div
      style={style}
      onTouchStart={handleTouchStart}
      onTransitionEnd={handleTransitionEnd}
    >
      {children}
    </div>
  );
}
