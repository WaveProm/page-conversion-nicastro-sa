"use client";

import { useState } from "react";
import ShareTrigger from "./ShareTrigger";
import SharePopUp from "./PopUpForm";

export default function ShareDemo({ className = "" }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex items-start ${className}`}>
      <ShareTrigger onClick={() => setOpen(true)} />
      <SharePopUp open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
