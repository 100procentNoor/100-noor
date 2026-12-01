import { createFileRoute, Link } from "@tanstack/react-router";
import { offers, site, themes, type BrandColor } from "@/content/site";
import { Dot } from "@/components/site/Dot";
import { PhotoWithCircle } from "@/components/site/PhotoCircle";
import { photos } from "@/components/site/photos";
import { brandBg, brandText } from "@/components/site/brand";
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

const themeColors: BrandColor[] = ["lilac", "yellow", "blue", "green", "lilac", "blue", "yellow", "green", "blue", "lilac", "yellow", "green", "blue", "lilac", "green", "yellow"];

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 md:grid-cols-[1fr_1.05fr] md:pt-20">
        <div>
          <h1 className="text-6xl md:text-8xl">
            Welkom bij <span className="text-brand-orange">100%</span>noor
          </h1>
          <p className="mt-5 font-script text-3xl text-brand-green">{site.slogan}</p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/80">
            Ik ben Noor. Ik kom met mijn koffers vol knutselgerief naar jullie feest of evenement, en zorg dat de kinderen
            met blije snoetjes en een zelfgemaakt kunstwerk naar huis gaan.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-brand-orange px-7 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-105">
              Doe een aanvraag
            </Link>
            <Link to="/kinderfeestjes" className="rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-105">
              Ontdek de feestjes
            </Link>
          </div>
        </div>
        <PhotoWithCircle
          src={photos.feest}
          alt="Noor knutselt samen met kinderen op een feest"
          color="blue"
          priority
          note={<>welkom op<br />mijn pagina!</>}
          className="aspect-[4/5]"
        />
      </section>

      <section className="mx-auto mt-32 max-w-6xl px-5">
        <h2 className="text-5xl md:text-6xl">Wat ik doe</h2>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {offers.map((o) => (
            <li key={o.to}>
              <Link to={o.to} className="group block">
                <PhotoWithCircle src={photos[o.photo]} alt={o.title} color={o.color} title={o.short} className="aspect-[4/3] transition-transform duration-300 group-hover:-translate-y-1" />
                <p className="mt-5 text-lg text-foreground/80">{o.text}</p>
                <span className="mt-2 inline-flex items-center gap-2 font-bold text-primary group-hover:underline">
                  <Dot color={o.color} /> Meer lezen
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-32 overflow-hidden bg-brand-orange py-20 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-6xl text-current md:text-7xl">thema's</h2>
          <p className="mt-3 max-w-xl font-script text-2xl">Ik heb al heel wat thema's uitgewerkt, maar sta zeker open voor nieuwe ideetjes!</p>
          <ul className="mt-12 flex flex-wrap justify-center gap-4">
            {themes.map((t, i) => {
              const c = themeColors[i % themeColors.length] ?? "blue";
              return (
                <li key={t} className={`flex size-32 items-center justify-center rounded-full p-4 text-center font-script text-lg leading-snug md:size-40 md:text-xl ${brandBg[c]} ${brandText[c]}`}>
                  {t}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-32 grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <PhotoWithCircle src={photos.maat} alt="Noor aan het knutselen met een kind" color="lilac" title="over mij" className="aspect-[4/5]" />
        <div>
          <h2 className="text-5xl">Persoonlijk, van begin tot eind</h2>
          <p className="mt-5 text-lg leading-relaxed text-foreground/80">
            100%Noor is geen groot bedrijf. Ik werk alleen, en dat merk je: ik denk mee over jullie thema, maak de
            materialen zelf klaar en sta er op de dag zelf ook echt. Jij geniet mee, ik zorg voor de rest.
          </p>
          <Link to="/over" className="mt-6 inline-block rounded-full bg-brand-lilac px-7 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-105">Meer over mij</Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
