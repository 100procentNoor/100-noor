import { Link } from "@tanstack/react-router";

export function ContactCta({ title = "zullen we samen iets moois bedenken?", text = "Vertel me waar je aan denkt. Ik antwoord meestal binnen een paar dagen." }: { title?: string; text?: string }) {
  return (
    <section className="px-5 pt-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-brand-green px-8 py-16 text-center text-primary-foreground md:py-20">
        <span aria-hidden className="absolute -left-16 -top-16 size-48 rounded-full bg-brand-yellow" />
        <span aria-hidden className="absolute -bottom-20 -right-10 size-56 rounded-full bg-brand-lilac" />
        <div className="relative">
          <h2 className="text-4xl text-current md:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl font-script text-base">{text}</p>
          <Link to="/contact" className="mt-8 inline-block rounded-full bg-background px-8 py-3.5 font-bold text-primary transition-transform hover:scale-105">
            Doe een aanvraag
          </Link>
        </div>
      </div>
    </section>
  );
}
