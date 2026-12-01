import { createFileRoute, Link } from "@tanstack/react-router";
import { offers, site } from "@/content/site";
import { Dot } from "@/components/site/Dot";
import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { ContactCta } from "@/components/site/ContactCta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "100%Noor – Creatieve kinderfeestjes en workshops" },
      { name: "description", content: "Ik organiseer originele kinderfeestjes, knutselworkshops, kindergrime en creatief maatwerk. Knutselkriebels tot achter je oor!" },
      { property: "og:title", content: "100%Noor – Creatieve kinderfeestjes en workshops" },
      { property: "og:description", content: "Ik organiseer originele kinderfeestjes, knutselworkshops, kindergrime en creatief maatwerk. Knutselkriebels tot achter je oor!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 md:grid-cols-[1.05fr_1fr] md:pt-24">
        <div>
          <p className="font-script text-lg text-brand-green">{site.slogan}</p>
          <h1 className="mt-5 text-4xl leading-[1.1] md:text-6xl">Creatieve feestjes en workshops, met de hand gemaakt.</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/80">
            Ik ben Noor. Ik kom met mijn koffers vol knutselgerief naar jullie feest of evenement, en zorg dat de kinderen
            met rode wangen en een zelfgemaakt kunstwerk naar huis gaan.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground transition-opacity hover:opacity-90">
              Doe een aanvraag
            </Link>
            <Link to="/kinderfeestjes" className="rounded-full border border-primary/25 px-7 py-3.5 font-bold text-primary transition-colors hover:bg-primary/5">
              Ontdek de feestjes
            </Link>
          </div>
        </div>
        <PhotoPlaceholder label="openingsfoto van een feestje" color="orange" className="aspect-[4/5]" />
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-5">
        <h2 className="text-3xl md:text-4xl">Wat ik doe</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o) => (
            <li key={o.to}>
              <Link to={o.to} className="group block">
                <PhotoPlaceholder label={o.title.toLowerCase()} color={o.color} round />
                <h3 className="mt-5 flex items-center gap-2 text-lg">
                  <Dot color={o.color} /> {o.title}
                </h3>
                <p className="mt-2 text-foreground/75">{o.text}</p>
                <span className="mt-3 inline-block text-sm font-bold text-primary group-hover:underline">Meer lezen →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-28 bg-surface py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <PhotoPlaceholder label="portret van Noor" color="lilac" className="aspect-square" />
          <div>
            <h2 className="text-3xl md:text-4xl">Persoonlijk, van begin tot eind</h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80">
              100%Noor is geen groot bedrijf. Ik werk alleen, en dat merk je: ik denk mee over jullie thema, maak de
              materialen zelf klaar en sta er op de dag zelf ook echt. Jij geniet mee, ik zorg voor de rest.
            </p>
            <Link to="/over" className="mt-6 inline-block font-bold text-primary hover:underline">Meer over mij →</Link>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
