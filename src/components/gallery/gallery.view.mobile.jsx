"use client";

import PopUpWrapper from "../PopUp/PopUpWrapper";
import { Separator } from "../separator";
import { GALLERY_ITEMS } from "./gallery.config";
import { useEffect } from "react";

export const GalleryViewMobile = ({ item }) => {
  const currentId = item?.id;

  useEffect(() => {
    if (!currentId) return;
    const el = document.querySelector(`#gallery-${currentId}`);
    if (el) el.scrollIntoView({ block: "start" });
  }, [currentId]);

  return (
    <div className="text-white flex flex-col items-center w-screen h-screen overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {GALLERY_ITEMS.map((it) => (
        <div
          key={it.id}
          id={`gallery-${it.id}`}
          data-id={it.id}
          className="flex flex-col"
        >
          <img
            src={it.src}
            alt={it.alt || ""}
            className="object-cover object-center w-screen h-auto"
          />
          <article className="flex flex-col w-screen bg-black">
            <Separator />
            <p className="p-4">{it.title || "Projet"}</p>
            <Separator />

            {Array.isArray(it.description) ? (
              <div className="p-4 text-sm whitespace-pre-wrap">
                {it.description.map((p, i) => (
                  <p key={i} className="mb-4 last:mb-0 whitespace-pre-wrap">
                    {p}
                  </p>
                ))}
              </div>
            ) : it.description ? (
              <p className="p-4 text-sm whitespace-pre-wrap">
                {it.description}
              </p>
            ) : null}
            <PopUpWrapper className="ml-4" />
          </article>
        </div>
      ))}
    </div>
  );
};
