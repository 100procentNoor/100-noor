import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import logo from "@/assets/logo-100-noor.png.asset.json";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Link to="/" aria-label="100%Noor – naar de startpagina" className="shrink-0">
          <img src={logo.url} alt="100%Noor" width={140} height={97} className="h-16 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Hoofdmenu">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-semibold text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary underline decoration-brand-orange decoration-2 underline-offset-8" }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/contact" className="rounded-full bg-brand-orange px-5 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90">
            Contact
          </Link>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="100%Noor op Instagram"
            className="rounded-full p-2 text-primary transition-colors hover:bg-primary/5"
          >
            <Instagram className="size-5" />
          </a>
        </nav>
        <button
          type="button"
          className="rounded-full p-2 text-primary lg:hidden"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border px-5 pb-6 lg:hidden" aria-label="Mobiel menu">
          <ul className="flex flex-col gap-1 pt-3">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} className="block py-2.5 text-base font-semibold text-primary">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-3 inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">
            Contact
          </Link>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Instagram className="size-5" aria-hidden />
            Volg mij op Instagram
          </a>
        </nav>
      )}
    </header>
  );
}
