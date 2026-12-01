import type { BrandColor } from "@/content/site";
import { brandBg } from "./brand";

export function Dot({ color, className = "" }: { color: BrandColor; className?: string }) {
  return <span aria-hidden className={`inline-block size-3 shrink-0 rounded-full ${brandBg[color]} ${className}`} />;
}
