import type { ReactNode } from "react";
import type { BrandColor } from "@/content/site";
import { brandBg, brandText } from "./brand";

/** Foto met een grote gekleurde cirkel erover, zoals op Instagram. */
export function PhotoWithCircle({
  src,
  alt,
  color,
  title,
  note,
  circle = "top-left",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  color: BrandColor;
  title?: string;
  note?: ReactNode;
  circle?: "top-left" | "bottom-right";
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="absolute inset-0 size-full object-cover"
      />
      {title && (
        <div className={`absolute -left-10 -top-10 flex aspect-square w-[62%] max-w-96 items-end rounded-full pb-[16%] pl-[20%] pr-[6%] ${brandBg[color]} ${brandText[color]}`}>
          <p className="font-display text-2xl font-semibold leading-none md:text-4xl">{title}</p>
        </div>
      )}
      {note && (
        <div className={`absolute -bottom-12 -right-12 flex aspect-square w-[58%] max-w-80 items-center justify-center rounded-full p-12 text-center ${circle === "bottom-right" ? brandBg[color] : "bg-brand-yellow"} ${circle === "bottom-right" ? brandText[color] : "text-primary"}`}>
          <div className="font-script text-lg leading-relaxed md:text-xl">{note}</div>
        </div>
      )}
    </div>
  );
}
