import { Link } from "@tanstack/react-router";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold text-primary">100%Noor</p>
          <p className="mt-2 font-script text-sm text-brand-green">{site.slogan}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {nav.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="text-foreground/75 hover:text-primary">{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="text-sm text-foreground/75">
          <p>Zin in iets creatiefs?</p>
          <Link to="/contact" className="mt-3 inline-block rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground">
            Vraag vrijblijvend aan
          </Link>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} 100%Noor</p>
    </footer>
  );
}
