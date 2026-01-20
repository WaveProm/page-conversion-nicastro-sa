"use client";

import { createPortal } from "react-dom";
import { GalleryPortal } from "./gallery.portal";
import { useState, useEffect } from "react";
import { GALLERY_ITEMS } from "./gallery.config";

export const Gallery = ({ mobile }) => {
  const [open, setOpen] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const currentItem = GALLERY_ITEMS.find((item) => item.id === currentId);
  useEffect(() => {}, [open, currentId, currentItem]);

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY || window.pageYOffset || 0;

    const html = document.documentElement;
    const body = document.body;

    const prev = {
      htmlScrollBehavior: html.style.scrollBehavior,
      htmlOverscroll: html.style.overscrollBehavior,
      bodyOverscroll: body.style.overscrollBehavior,
      bodyTouchAction: body.style.touchAction,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
    };

    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";
    body.style.touchAction = "none";

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    html.style.scrollBehavior = "auto";

    return () => {
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.left = prev.bodyLeft;
      body.style.right = prev.bodyRight;
      body.style.width = prev.bodyWidth;
      body.style.touchAction = prev.bodyTouchAction;
      html.style.overscrollBehavior = prev.htmlOverscroll;
      body.style.overscrollBehavior = prev.bodyOverscroll;

      window.scrollTo(0, scrollY);
      html.style.scrollBehavior = prev.htmlScrollBehavior;
    };
  }, [open]);
  return (
    <div className="my-24 grid grid-cols-3 lg:w-[900px] w-full lg:h-[900px] h-auto lg:auto-rows-[375px] overflow-auto mx-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>img]:object-cover [&>img]:object-center [&>img]:w-full [&>img]:aspect-4/5 lg:[&>img]:w-[300px] lg:[&>img]:h-[375px] lg:[&>img]:aspect-auto">
      {GALLERY_ITEMS.map((item) => (
        <img
          className="cursor-pointer"
          key={item.id}
          src={item.src}
          onClick={() => {
            setCurrentId(item.id);
            setOpen(true);
          }}
        />
      ))}
      {open &&
        createPortal(
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-10 flex items-center justify-center bg-neutral-900/90"
          >
            <div className="w-[900px]" onClick={(e) => e.stopPropagation()}>
              <GalleryPortal
                mobile={mobile}
                item={currentItem}
                onDismiss={() => setOpen(false)}
              />
              <button
                onClick={() => setOpen(false)}
                className="absolute top-0 right-0 m-4"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="#ffffff"
                  className="bi bi-x-lg"
                  viewBox="0 0 16 16"
                >
                  <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                </svg>
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
