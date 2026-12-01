import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { photos } from "@/components/site/photos";
import { ContactCta } from "@/components/site/ContactCta";
import { PhotoMarquee } from "@/components/site/PhotoMarquee";
import { site } from "@/content/site";

export const Route = createFileRoute("/over")({
  head: () => ({
    meta: [
      { title: "Over Noor – 100%Noor" },
      { name: "description", content: "Maak kennis met Noor, de creatieve duizendpoot achter 100%Noor." },
      { property: "og:title", content: "Over Noor – 100%Noor" },
      { property: "og:description", content: "Maak kennis met Noor, de creatieve duizendpoot achter 100%Noor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Over mij" title="Hallo, ik ben Noor" color="lilac" photo={photos.portret} photoAlt="Portret van Noor">
        <p>Zolang ik me kan herinneren, ben ik aan het knutselen, naaien en verzinnen. Een lege doos was voor mij nooit zomaar een doos.</p>
        <p>Die liefde voor creativiteit wilde ik delen. Zo ontstond 100%Noor: een kleine zaak waar ik kinderen (en hun ouders) laat ontdekken hoeveel plezier je beleeft aan zelf iets maken.</p>
        <p>Ik werk persoonlijk en met aandacht voor elk detail. Elk feestje en elke opdracht is voor mij een nieuw avontuur.</p>
        <p className="font-script">{site.slogan}</p>
      </PageIntro>
      <PhotoMarquee />
      <ContactCta />
    </>
  );
}
