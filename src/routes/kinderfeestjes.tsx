import { createFileRoute } from "@tanstack/react-router";
import { FeatureList, PageIntro } from "@/components/site/PageIntro";
import { photos } from "@/components/site/photos";
import { PhotoWithCircle } from "@/components/site/PhotoCircle";
import { ContactCta } from "@/components/site/ContactCta";
import { PhotoMarquee } from "@/components/site/PhotoMarquee";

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
  { title: "Spelletjes en opdrachten", text: "Leuke spelletjes waarbij iedereen mee kan doen, groot of klein. Alle activiteiten zijn uitgewerkt op maat van de feestvarkens." },
  { title: "Creatieve knutselactiviteit", text: "Elk kind maakt iets om mee naar huis te nemen." },
  { title: "Interactief voorleesmoment", text: "Een interactief voorleesmoment in het gekozen thema van het feestje. Noor brengt allerlei leuke boeken mee, de jarige mag kiezen welk zal worden voorgelezen." },
  { title: "Kindergrime en/of glittertattoos", text: "Als kers op de taart, tovert Noor een mooi schminkje op ieder kind dat dit wenst. Of liever een vleugje glitter?" },
  { title: "Bestaand thema of volledig op maat", text: "Piraten, eenhoorns, ruimte… of een thema dat je graag wilt laten uitwerken door Noor." },
];

function Page() {
  return (
    <>
      <PageIntro eyebrow="Kinderfeestjes" title="Themafeest" color="blue" photo={photos.thema} photoAlt="Verklede kinderen op een prinsessenfeest">
        <p>Ik kom bij jullie thuis of op een plek die we afspreken, en breng alle nodige materialen mee. Jullie hoeven niets voor te bereiden.</p>
        <p>Samen kiezen we wat bij jullie kind past. Daarna neem ik het over, zodat jij gewoon mee kan genieten.</p>
        <p className="text-base leading-relaxed">Op zaterdag of zondag van 14u-17u.<br />Ieder themafeestje wordt uitgewerkt voor 10 feestbeesten. Iets meer of minder kinderen is bespreekbaar, maar veel meer vergt een andere feestformule.</p>
      </PageIntro>
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-5xl">Wat er allemaal kan</h2>
        <div className="mt-10"><FeatureList items={parts} color="orange" /></div>
      </section>
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <PhotoWithCircle src={photos.feest} alt="Kinderen knutselen op een feestje" color="orange" title="knutselen" note={<>ik breng alles mee,<br />jij geniet mee!</>} circle="bottom-right" className="aspect-[16/10]" />
      </section>
      <PhotoMarquee />
      <ContactCta title="Plan je een feestje?" text="Laat me weten wanneer, voor hoeveel kinderen en welk thema je in gedachten hebt." />
    </>
  );
}
