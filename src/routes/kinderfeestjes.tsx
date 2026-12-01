import { createFileRoute } from "@tanstack/react-router";
import { FeatureList, PageIntro } from "@/components/site/PageIntro";
import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { ContactCta } from "@/components/site/ContactCta";

export const Route = createFileRoute("/kinderfeestjes")({
  head: () => ({
    meta: [
      { title: "Kinderfeestjes aan huis – 100%Noor" },
      { name: "description", content: "Originele kinderfeestjes bij jullie thuis of op locatie: speurtocht, spelletjes, knutselen en grime. Ik breng alles mee." },
      { property: "og:title", content: "Kinderfeestjes aan huis – 100%Noor" },
      { property: "og:description", content: "Originele kinderfeestjes bij jullie thuis of op locatie: speurtocht, spelletjes, knutselen en grime. Ik breng alles mee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const parts = [
  { title: "Speurtocht of zoektocht", text: "Een avontuur met raadsels en opdrachten, binnen of buiten." },
  { title: "Spelletjes en opdrachten", text: "Leuke spelletjes waarbij iedereen mee kan doen, groot of klein." },
  { title: "Creatieve knutselactiviteit", text: "Elk kind maakt iets om mee naar huis te nemen." },
  { title: "Kindergrime en glittertattoos", text: "Als kers op de taart, of als volwaardig onderdeel." },
  { title: "Bestaand thema of volledig op maat", text: "Piraten, eenhoorns, ruimte… of een thema dat we samen uitwerken." },
];

function Page() {
  return (
    <>
      <PageIntro eyebrow="Kinderfeestjes" title="Een feestje waar ze nog lang over praten" color="orange" photo="kinderfeestje aan huis">
        <p>Ik kom bij jullie thuis of op een plek die we afspreken, en breng alle materialen mee. Jullie hoeven niets voor te bereiden.</p>
        <p>Samen kiezen we wat bij jullie kind past. Daarna neem ik het over, zodat jij gewoon mee kan genieten.</p>
      </PageIntro>
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-3xl">Wat er allemaal kan</h2>
        <div className="mt-10"><FeatureList items={parts} color="orange" /></div>
      </section>
      <section className="mx-auto mt-20 grid max-w-6xl gap-6 px-5 sm:grid-cols-3">
        <PhotoPlaceholder label="speurtocht" color="orange" className="aspect-square" />
        <PhotoPlaceholder label="knutselen" color="yellow" className="aspect-square" />
        <PhotoPlaceholder label="taart en thema" color="lilac" className="aspect-square" />
      </section>
      <ContactCta title="Plan je een feestje?" text="Laat me weten wanneer, voor hoeveel kinderen en welk thema je in gedachten hebt." />
    </>
  );
}
