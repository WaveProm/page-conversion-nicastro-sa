"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Form from "@/lib/next-js-form/ReactForm/Form";

export default function PopUpForm({ open = false, onClose, offer }) {
  const portalRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const scrollYRef = useRef(0);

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
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        onClick={onClose}
        className={`absolute inset-0 bg-neutral-900/90 transition-opacity duration-150 ${
          entered ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`
          absolute bg-neutral-950 border-l border-t border-r border-white/15 rounded-t-2xl p-4 py-8
          w-full bottom-0 h-fit
          will-change-transform
          lg:max-w-3xl lg:left-1/2 lg:-translate-x-1/2
          transition-transform duration-150 ease-out
          ${entered ? "translate-y-0" : "translate-y-full"}
        `}
      >
        <h2 className=" text-white font-extralight text-2xl mt-4 px-2">
          Rapide & Sans Engagement
        </h2>
        <div className="flex flex-row gap-6 px-2 mb-4 mt-2">
          <p className="text-[#ffdd00]/45 text-md font-extralight">
            Depuis 1983
          </p>

          <p className="text-[#ffdd00]/45 text-md font-extralight">
            + 20'000 Interventions
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-xs text-white/70 border border-white/30 absolute top-0 right-0 mx-4 mt-4 px-2 py-1 rounded-sm"
        >
          Fermer
        </button>

        <Form offer={offer} />
      </div>
    </div>,
    portalRef.current
  );
}
