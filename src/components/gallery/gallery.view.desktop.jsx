"use client";

import PopUpTrigger from "../PopUp/PopUpTrigger";
import PopUpWrapper from "../PopUp/PopUpWrapper";
import { Separator } from "../separator";
import { GALLERY_ITEMS } from "./gallery.config";
import { useEffect } from "react";

export const GalleryViewDesktop = ({ item }) => {
  const currentId = item?.id;

  useEffect(() => {
    if (!currentId) return;
    const el = document.querySelector(`#gallery-${currentId}`);
    if (el) el.scrollIntoView({ block: "start" });
  }, [currentId]);

  return (
    <div className="text-white flex flex-col items-center lg:w-[900px] h-[900px] overflow-auto mx-auto my-32 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:border lg:border-white/10 rounded-md">
      {GALLERY_ITEMS.map((it) => (
        <div
          key={it.id}
          id={`gallery-${it.id}`}
          data-id={it.id}
          className="flex flex-col lg:flex-row"
        >
          <img
            src={it.src}
            alt={it.alt || ""}
            className="object-cover object-center w-[555px] h-auto mx-auto"
          />
          <article className="flex flex-col w-[555px] mx-auto lg:w-[400px] bg-black/40 backdrop-blur-md lg:border-l lg:border-white/10">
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
