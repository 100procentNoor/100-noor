// Alle teksten van de website staan hier samen, zodat ze makkelijk aan te passen zijn.

export type BrandColor = "blue" | "orange" | "yellow" | "lilac" | "green";

export const site = {
  name: "100%Noor",
  slogan: "Knutselkriebels tot achter je oor!",
  email: "hallo@100noor.be",
  instagram: "https://www.instagram.com/100procentnoor/",
};

export const nav = [
  { to: "/kinderfeestjes", label: "Kinderfeestjes" },
  { to: "/knutseltafels-workshops", label: "Knutseltafels & workshops" },
  { to: "/kindergrime-glittertattoos", label: "Grime & glitter" },
  { to: "/creatief-op-maat", label: "Creatief op maat" },
  { to: "/over", label: "Over mij" },
  { to: "/reviews", label: "Reviews" },
] as const;

export const offers = [
  {
    to: "/kinderfeestjes",
    photo: "thema" as const,
    color: "blue" as BrandColor,
    title: "Kinderfeestjes",
    short: "kinderfeestjes",
    text: "Een feestje bij jullie thuis, met speurtocht, spelletjes en knutselen. Ik breng alles mee.",
  },
  {
    to: "/knutseltafels-workshops",
    photo: "tafel" as const,
    color: "lilac" as BrandColor,
    title: "Knutseltafels & workshops",
    short: "knutseltafels",
    text: "Een creatieve knutseltafel op je lente-of communiefeest, huwelijk, markt of evenement.",
  },
  {
    to: "/kindergrime-glittertattoos",
    photo: "portret" as const,
    color: "green" as BrandColor,
    title: "Kindergrime & glittertattoos",
    short: "grime & glitter",
    text: "Tijgers, vlinders en sterrenstof. Voor feestjes en evenementen.",
  },
  {
    to: "/creatief-op-maat",
    photo: "maat" as const,
    color: "yellow" as BrandColor,
    title: "Creatief op maat",
    short: "op maat",
    text: "Naaiwerk, geboortekaartjes en cadeautjes met een persoonlijk tintje.",
  },
] as const;

export const activityTypes = [
  "Kinderfeestje",
  "Knutseltafel of workshop",
  "Kindergrime of glittertattoos",
  "Creatief op maat",
  "Iets anders",
] as const;

export const themes = [
  "ruimtemissie", "eenhoorns en regenbogen", "circus", "slijmfeest", "lego / ninjago", "voetbal",
  "ridders, prinsessen en draken", "paard / pony", "superhelden", "dierensafari", "onderwaterwereld",
  "elfen, feetjes en trollen", "snoepjes-escape", "dino's", "stitch", "jouw idee?",
] as const;
