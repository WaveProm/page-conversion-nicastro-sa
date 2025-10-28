"use client";

import Tahoe from "../Tahoe";

export default function ShareButton() {
  const URL = "https://exemple.com";

  const waHref = ({ body = "" } = {}) => {
    const messageBody = [body, URL].filter(Boolean).join(" ");
    return `https://wa.me/?text=${encodeURIComponent(messageBody)}`;
  };

  const mailtoHref = ({ to = "", subject = "", body = "" } = {}) => {
    const mailBody = [body, URL].filter(Boolean).join("\n\n");
    const p = new URLSearchParams({ subject, body: mailBody });
    return `mailto:${encodeURIComponent(to)}?${p.toString()}`;
  };

  const WhatsApp = waHref({ body: "Regarde ce service" });
  const mail = mailtoHref({
    subject: "Reco de service",
    body: "À valider svp",
  });

  return (
    <>
      <div className="sticky top-0 z-10 flex justify-center gap-1 h-14 w-full py-1 px-8">
        <Tahoe>
          <p className="text-white text-xs font-medium">
            Partager les services
          </p>

          <div className="inline-flex items-center gap-0.5">
            <a href={WhatsApp} target="_blank" rel="noopener noreferrer">
              <img
                src="/wa-icon.png"
                alt="WhatsApp"
                className="w-9 h-auto saturate-50 tint opacity-85"
              />
            </a>
            <a href={mail}>
              <img
                src="/mail-icon.png"
                alt="Email"
                className="w-9 h-auto  saturate-50 tint opacity-85"
              />
            </a>
          </div>
        </Tahoe>
        <Tahoe
          vars={{
            "--w": "56px",
            "--h": "44px",
          }}
        >
          <a
            href={"tel:0760000000"}
            className="text-center w-20 h-12 flex items-center justify-center"
          >
            📞
          </a>
        </Tahoe>
      </div>
    </>
  );
}
