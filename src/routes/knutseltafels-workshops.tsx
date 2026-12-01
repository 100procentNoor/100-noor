import { createFileRoute } from "@tanstack/react-router";
import { FeatureList, PageIntro } from "@/components/site/PageIntro";
import { Dot } from "@/components/site/Dot";
import { photos } from "@/components/site/photos";
import { ContactCta } from "@/components/site/ContactCta";
import { PhotoMarquee } from "@/components/site/PhotoMarquee";

export const Route = createFileRoute("/knutseltafels-workshops")({
  head: () => ({
    meta: [
      { title: "Knutseltafels & workshops – 100%Noor" },
      { name: "description", content: "Creatieve knutseltafels en workshops voor communies, lentefeesten, huwelijken, babyborrels, markten en evenementen." },
      { property: "og:title", content: "Knutseltafels & workshops – 100%Noor" },
      { property: "og:description", content: "Creatieve knutseltafels en workshops voor communies, lentefeesten, huwelijken, babyborrels, markten en evenementen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const occasions = ["Communies", "Lentefeesten", "Huwelijken", "Babyborrels", "Markten", "Bedrijfs- en buurtfeesten"];

function Page() {
  return (
    <>
      <PageIntro eyebrow="Knutseltafels & workshops" title="knutseltafel op jouw event" color="lilac" photo={photos.tafel} photoAlt="Knutseltafel met materiaal in een tuin">
        <p>Terwijl de volwassenen bijpraten, zitten de kinderen geconcentreerd te knippen, plakken en kleuren aan mijn knutseltafel.</p>
        <p>Ik stem de activiteit af op de gelegenheid, de leeftijd en het aantal kinderen.</p>
      </PageIntro>
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-5xl">Voor allerlei gelegenheden</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {occasions.map((o) => (
            <li key={o} className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-semibold text-primary">
              <Dot color="orange" /> {o}
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <h2 className="text-5xl">Twee manieren</h2>
        <div className="mt-10">
          <FeatureList
            color="lilac"
            items={[
              { title: "Begeleide workshop", text: "Een vaste groep, een vast moment, en samen werken we stap voor stap naar een eindresultaat. Max. capaciteit: 15 kinderen." },
              { title: "Vrije inloop", text: "Kinderen komen en gaan wanneer ze willen. Ideaal voor markten en grote feesten. Max. capaciteit: 30 kinderen.\n\n\nToch meer kinderen op jouw evenement? Doe gerust een aanvraag en ik bekijk of het wat er alsnog mogelijk is!" },
            ]}
          />
        </div>
      </section>
      <PhotoMarquee />
      <ContactCta />
    </>
  );
}
