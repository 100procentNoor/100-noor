import { Link } from "@tanstack/react-router";

export function ContactCta({ title = "Zullen we samen iets moois bedenken?", text = "Vertel me waar je aan denkt. Ik antwoord meestal binnen een paar dagen." }: { title?: string; text?: string }) {
  return (
    <section className="mx-auto mt-24 max-w-3xl px-5 text-center">
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-foreground/75">{text}</p>
      <Link to="/contact" className="mt-8 inline-block rounded-full bg-primary px-8 py-3.5 font-bold text-primary-foreground transition-opacity hover:opacity-90">
        Doe een aanvraag
      </Link>
    </section>
  );
}
