import type { BrandColor } from "@/content/site";

export const brandBg: Record<BrandColor, string> = {
  blue: "bg-brand-blue",
  orange: "bg-brand-orange",
  yellow: "bg-brand-yellow",
  lilac: "bg-brand-lilac",
  green: "bg-brand-green",
};

export const brandSoftBg: Record<BrandColor, string> = {
  blue: "bg-brand-blue/10",
  orange: "bg-brand-orange/15",
  yellow: "bg-brand-yellow/40",
  lilac: "bg-brand-lilac/20",
  green: "bg-brand-green/15",
};

export const brandText: Record<BrandColor, string> = {
  blue: "text-primary-foreground",
  orange: "text-primary-foreground",
  yellow: "text-primary",
  lilac: "text-primary-foreground",
  green: "text-primary-foreground",
};
