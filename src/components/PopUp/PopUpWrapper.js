"use client";

import { useState } from "react";
import PopUpTrigger from "./PopUpTrigger";
import PopUpForm from "./PopUpForm";

export default function PopUpWrapper({
  className = "",
  offer = "devis offert",
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex items-start ${className}`}>
      <PopUpTrigger offer={offer} onClick={() => setOpen(true)} />
      <PopUpForm offer={offer} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
