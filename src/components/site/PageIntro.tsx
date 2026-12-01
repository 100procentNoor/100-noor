import type { ReactNode } from "react";
import type { BrandColor } from "@/content/site";
import { Dot } from "./Dot";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export function PageIntro({ eyebrow, title, color, photo, children }: { eyebrow: string; title: string; color: BrandColor; photo: string; children: ReactNode }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 md:grid-cols-2 md:pt-24">
      <div>
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground/60">
          <Dot color={color} /> {eyebrow}
        </p>
        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">{title}</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/80">{children}</div>
      </div>
      <PhotoPlaceholder label={photo} color={color} className="aspect-[4/5] md:aspect-[4/5]" />
    </section>
  );
}

export function FeatureList({ items, color }: { items: { title: string; text: string }[]; color: BrandColor }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i.title} className="flex gap-4">
          <Dot color={color} className="mt-2" />
          <div>
            <h3 className="text-lg">{i.title}</h3>
            <p className="mt-1 text-foreground/75">{i.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
