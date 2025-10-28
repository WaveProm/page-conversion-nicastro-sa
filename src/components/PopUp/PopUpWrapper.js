"use client";

import { useState } from "react";
import PopUpTrigger from "./PopUpTrigger";
import PopUpForm from "./PopUpForm";

export default function PopUpWrapper({ className = "" }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex items-start ${className}`}>
      <PopUpTrigger onClick={() => setOpen(true)} />
      <PopUpForm open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
