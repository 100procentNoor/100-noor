import { createFileRoute } from "@tanstack/react-router";
import { FeatureList, PageIntro } from "@/components/site/PageIntro";
import { photos } from "@/components/site/photos";
import { ContactCta } from "@/components/site/ContactCta";
import { PhotoMarquee } from "@/components/site/PhotoMarquee";

export const Route = createFileRoute("/creatief-op-maat")({
  head: () => ({
    meta: [
      { title: "Creatief op maat – 100%Noor" },
      { name: "description", content: "Naaiwerk, borduurwerk, kostuums, gepersonaliseerde cadeautjes, geboortekaartjes en doopsuikerstickers op maat." },
      { property: "og:title", content: "Creatief op maat – 100%Noor" },
      { property: "og:description", content: "Naaiwerk, borduurwerk, kostuums, gepersonaliseerde cadeautjes, geboortekaartjes en doopsuikerstickers op maat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const items = [
  { title: "Gepersonaliseerde cadeautjes", text: "Een persoonlijk geschenk dat je nergens anders vindt.\nNaai- of borduurwerkjes. Een leuk geboortegeschenkje zoals een gepersonaliseerd dekentje, vlaggenlijn, speelgoedmand, turnzakje,...enz." },
  { title: "Geboortekaartjes", text: "Ik ontwerp met veel liefde een kaartje dat helemaal bij jullie en het kleintje past." },
  { title: "Doopsuikerstickers", text: "Bijpassende stickers en labels voor het doopsuiker." },
];

function Page() {
  return (
    <>
      <PageIntro eyebrow="Creatief op maat" title="Ontwerp op maat" color="yellow" photo={photos.maat} photoAlt="Noor werkt aan een creatief ontwerp">
        <p>Naast feestjes en workshops werk ik ook graag aan persoonlijke creatieve opdrachten. Van knutsels, naaiprojecten, borduursels, digitale ontwerpen zoals geboortekaarten tot doopsuikers....er is heel veel mogelijk...{"\n"}Vertel me je idee, en ik denk mee over hoe we het samen kunnen creeëren.</p>
      </PageIntro>
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-5xl">Waarmee ik je kan helpen</h2>
        <div className="mt-10"><FeatureList items={items} color="orange" /></div>
      </section>
      <PhotoMarquee />
      <ContactCta title="Heb je een idee?" text="Beschrijf kort wat je zoekt en tegen wanneer. Dan kijk ik wat mogelijk is." />
    </>
  );
}
