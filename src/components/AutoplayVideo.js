"use client";

import { useEffect, useRef, useState } from "react";
import { playInView } from "@/lib/playInView";

const AutoplayVideo = ({ src, poster }) => {
  const video = useRef(null);
  const [isBlocked, setIsBlocked] = useState(false);

  useEffect(() => playInView(video.current, setIsBlocked), []);

  return (
    <>
      <video
        ref={video}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
      />
      {isBlocked && (
        <button
          type="button"
          className="absolute top-32 right-6 z-20 lg:top-40 bg-black/40 border border-white/40 text-white text-sm py-2 px-4 rounded-2xl"
        >
          Lire la vidéo
        </button>
      )}
    </>
  );
};

export default AutoplayVideo;
