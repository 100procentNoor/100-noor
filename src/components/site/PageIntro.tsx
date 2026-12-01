import type { ReactNode } from "react";
import type { BrandColor } from "@/content/site";
import { brandBg, brandText } from "./brand";
import { Dot } from "./Dot";

export function PageIntro({ eyebrow, title, color, photo, photoAlt, children }: { eyebrow: string; title: string; color: BrandColor; photo: string; photoAlt: string; children: ReactNode }) {
  return (
    <section className={`${brandBg[color]} ${brandText[color]} overflow-hidden`}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="font-script text-base opacity-90">{eyebrow}</p>
          <h1 className="mt-4 text-5xl text-current md:text-7xl">{title}</h1>
          <div className="mt-8 space-y-4 text-lg leading-relaxed opacity-95">{children}</div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="aspect-square overflow-hidden rounded-full border-[10px] border-background">
            <img src={photo} alt={photoAlt} fetchPriority="high" className="size-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureList({ items, color }: { items: { title: string; text: string }[]; color: BrandColor }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i.title} className="flex gap-4">
          <Dot color={color} className="mt-1.5 size-5" />
          <div>
            <h3 className="text-2xl">{i.title}</h3>
            <p className="mt-1 text-foreground/75">{i.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
