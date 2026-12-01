import type { BrandColor } from "@/content/site";
import { brandSoftBg } from "./brand";

/** Tijdelijk fotovlak: vervang later door een eigen foto. */
export function PhotoPlaceholder({
  label,
  color = "yellow",
  className = "",
  round = false,
}: {
  label: string;
  color?: BrandColor;
  className?: string;
  round?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex p-5 ${brandSoftBg[color]} ${round ? "aspect-square items-center justify-center rounded-full text-center" : "items-end justify-start rounded-2xl"} ${className}`}
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-primary/60">Foto · {label}</span>
    </div>
  );
}
