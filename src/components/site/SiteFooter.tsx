import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-semibold">100%noor</p>
          <p className="mt-2 font-script text-lg text-brand-yellow">{site.slogan}</p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold opacity-85 transition-opacity hover:opacity-100"
          >
            <Instagram className="size-5" aria-hidden />
            Volg mij op Instagram
          </a>
        </div>
        <ul className="space-y-2 text-sm">
          {nav.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="opacity-85 hover:opacity-100">{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="text-sm">
          <p>Zin in iets creatiefs?</p>
          <Link to="/contact" className="mt-3 inline-block rounded-full bg-brand-orange px-5 py-2.5 font-bold text-primary-foreground">
            Vraag vrijblijvend aan
          </Link>
        </div>
      </div>
      <p className="pb-8 text-center text-xs opacity-70">© {new Date().getFullYear()} 100%Noor</p>
    </footer>
  );
}
