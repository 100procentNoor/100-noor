// Alle teksten van de website staan hier samen, zodat ze makkelijk aan te passen zijn.

export type BrandColor = "blue" | "orange" | "yellow" | "lilac" | "green";

export const site = {
  name: "100%Noor",
  slogan: "Knutselkriebels tot achter je oor!",
  email: "hallo@100noor.be",
};

export const nav = [
  { to: "/kinderfeestjes", label: "Kinderfeestjes" },
  { to: "/knutseltafels-workshops", label: "Knutseltafels & workshops" },
  { to: "/kindergrime-glittertattoos", label: "Grime & glitter" },
  { to: "/creatief-op-maat", label: "Creatief op maat" },
  { to: "/over", label: "Over mij" },
] as const;

export const offers = [
  {
    to: "/kinderfeestjes",
    color: "orange" as BrandColor,
    title: "Kinderfeestjes",
    text: "Een feestje bij jullie thuis, met speurtocht, spelletjes en knutselen. Ik breng alles mee.",
  },
  {
    to: "/knutseltafels-workshops",
    color: "yellow" as BrandColor,
    title: "Knutseltafels & workshops",
    text: "Een creatieve hoek op je communie, huwelijk, markt of evenement.",
  },
  {
    to: "/kindergrime-glittertattoos",
    color: "lilac" as BrandColor,
    title: "Kindergrime & glittertattoos",
    text: "Tijgers, vlinders en sterrenstof. Voor feestjes en evenementen.",
  },
  {
    to: "/creatief-op-maat",
    color: "blue" as BrandColor,
    title: "Creatief op maat",
    text: "Naaiwerk, kostuums, geboortekaartjes en cadeautjes met een persoonlijk tintje.",
  },
] as const;

export const activityTypes = [
  "Kinderfeestje",
  "Knutseltafel of workshop",
  "Kindergrime of glittertattoos",
  "Creatief op maat",
  "Iets anders",
] as const;
