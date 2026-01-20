import { headers } from "next/headers";
import { Gallery } from "./gallery";

const resolveDevice = (h) => {
  const ch = h.get("sec-ch-ua-mobile");
  if (ch) return ch === "?1";
  const ua = (h.get("user-agent") || "").toLowerCase();
  return /iphone|ipod|android.*mobile|windows phone|blackberry/.test(ua);
};

export default async function GallerySwitcher() {
  const h = await headers();
  const mobile = resolveDevice(h);
  return <Gallery mobile={mobile} />;
}
