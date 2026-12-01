const modules = import.meta.glob<{ default: { url: string } }>("@/assets/photos/balk/*.asset.json", { eager: true });

/** Alle foto's van feestjes en workshops voor de bewegende fotobalk. */
export const marqueePhotos = Object.entries(modules)
  .sort(([a], [b]) => Number(a.match(/(\d+)\./)?.[1]) - Number(b.match(/(\d+)\./)?.[1]))
  .map(([, m]) => m.default.url);
