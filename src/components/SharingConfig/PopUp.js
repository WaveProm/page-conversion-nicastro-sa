"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function SharePopUp({ open = false, onClose }) {
  const portalRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const scrollYRef = useRef(0);

  // portal dans <body>
  useEffect(() => {
    const el = document.createElement("div");
    el.setAttribute("data-share-portal", "");
    portalRef.current = el;
    document.body.appendChild(el);
    return () => {
      document.body.removeChild(el);
      portalRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    scrollYRef.current = window.scrollY || window.pageYOffset || 0;

    const html = document.documentElement;
    const body = document.body;

    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";
    body.style.touchAction = "none";

    body.style.position = "fixed";
    body.style.top = `-${scrollYRef.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    return () => {
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      body.style.touchAction = "";
      html.style.overscrollBehavior = "";
      body.style.overscrollBehavior = "";

      window.scrollTo(0, scrollYRef.current);
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(id);
    } else {
      setEntered(false);
    }
  }, [open]);

  if (!open || !portalRef.current) return null;

  return createPortal(
    <div className="fixed inset-0 z-10">
      <button
        type="button"
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-150 ${
          entered ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`
          absolute bg-white rounded-t-2xl p-4 
          w-full bottom-0 h-[280px]
          will-change-transform
          lg:max-w-3xl lg:left-1/2 lg:-translate-x-1/2 
          transition-transform duration-150 ease-out
          ${entered ? "translate-y-0" : "translate-y-full"}
        `}
      >
        <h2 className=" text-gray-600 text-2xl mb-2">Partager via</h2>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-red-700 border border-red-800 absolute top-0 right-0 m-4 px-2 py-1 rounded-sm"
        >
          Fermer
        </button>

        <div className="flex flex-row gap-2 items-start">
          <button type="button" className="text-gray-600 text-left">
            WhatsApp
          </button>
          <span className="text-gray-600">|</span>
          <button type="button" className="text-gray-600 text-left">
            Mail
          </button>
          <span className="text-gray-600">|</span>
          <button type="button" className="text-gray-600 text-left">
            LinkedIn
          </button>
        </div>
      </div>
    </div>,
    portalRef.current
  );
}
