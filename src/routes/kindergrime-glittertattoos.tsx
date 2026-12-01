import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { ContactCta } from "@/components/site/ContactCta";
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

const gallery: { label: string; color: BrandColor }[] = [
  { label: "tijger", color: "orange" },
  { label: "vlinder", color: "lilac" },
  { label: "superheld", color: "blue" },
  { label: "glittertattoo", color: "yellow" },
  { label: "eenhoorn", color: "lilac" },
  { label: "draak", color: "green" },
];

function Page() {
  return (
    <>
      <PageIntro eyebrow="Kindergrime & glittertattoos" title="Even iemand anders zijn" color="lilac" photo="kindergrime">
        <p>Een stoere tijger, een sierlijke vlinder of een glimmende glittertattoo. Ik werk met huidvriendelijke producten die je makkelijk weer afwast.</p>
        <p>Grime kan als onderdeel van een kinderfeestje, of apart op een evenement.</p>
      </PageIntro>
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-3xl">Een greep uit mijn werk</h2>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
          {gallery.map((g) => (
            <PhotoPlaceholder key={g.label} label={g.label} color={g.color} className="aspect-square" />
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
