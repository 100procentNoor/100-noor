import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { photos } from "@/components/site/photos";
import { brandBg } from "@/components/site/brand";
import { ContactCta } from "@/components/site/ContactCta";
import { PhotoMarquee } from "@/components/site/PhotoMarquee";
import type { BrandColor } from "@/content/site";

export const Route = createFileRoute("/kindergrime-glittertattoos")({
  head: () => ({
    meta: [
      { title: "Kindergrime & glittertattoos – 100%Noor" },
      { name: "description", content: "Kindergrime en glittertattoos voor kinderfeestjes en evenementen, met huidvriendelijke producten." },
      { property: "og:title", content: "Kindergrime & glittertattoos – 100%Noor" },
      { property: "og:description", content: "Kindergrime en glittertattoos voor kinderfeestjes en evenementen, met huidvriendelijke producten." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const gallery: { src: string; label: string; color: BrandColor }[] = [
  { src: photos.bloemen, label: "bloemen", color: "orange" },
  { src: photos.skelet, label: "skelet", color: "blue" },
  { src: photos.eenhoorn, label: "eenhoorn", color: "yellow" },
  { src: photos.vlinder, label: "vlinder", color: "lilac" },
];

function Page() {
  return (
    <>
      <PageIntro eyebrow="Kindergrime & glittertattoos" title="kindergrime op jouw feest" color="green" photo={photos.portret} photoAlt="Noor met bloemengrime">
        <p>Een stoere tijger, een sierlijke vlinder of een glimmende glittertattoo. Ik werk met huidvriendelijke producten die je makkelijk weer afwast.</p>
        <p>Grime kan als onderdeel van een kinderfeestje, of apart op een familiefeest of iets groter evenement.</p>
      </PageIntro>
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-5xl">Een greep uit mijn werk</h2>
        <ul className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          {gallery.map((g) => (
            <li key={g.label} className="text-center">
              <div className={`aspect-square overflow-hidden rounded-full p-2 ${brandBg[g.color]}`}>
                <img src={g.src} alt={`Kindergrime: ${g.label}`} loading="lazy" className="size-full rounded-full object-cover" />
              </div>
              <p className="mt-3 font-script text-primary">{g.label}</p>
            </li>
          ))}
        </ul>
      </section>
      <PhotoMarquee />
      <ContactCta />
    </>
  );
}
