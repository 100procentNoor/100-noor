import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent, type ReactNode } from "react";
import { activityTypes, site } from "@/content/site";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact – 100%Noor" },
      { name: "description", content: "Doe vrijblijvend een aanvraag voor een kinderfeestje, workshop, kindergrime of creatieve opdracht op maat." },
      { property: "og:title", content: "Contact – 100%Noor" },
      { property: "og:description", content: "Doe vrijblijvend een aanvraag bij 100%Noor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const field = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-hidden transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

function Page() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const m = useMutation({ mutationFn: send });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    m.mutate({ data: parsed.data });
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-14 px-5 pt-16 md:grid-cols-[1fr_1.3fr] md:pt-24">
      <div>
        <p className="font-script text-brand-orange">{site.slogan}</p>
        <h1 className="mt-4 text-5xl md:text-6xl">laten we iets moois maken</h1>
        <p className="mt-6 text-lg leading-relaxed text-foreground/80">
          Vertel me kort waar je aan denkt. Een aanvraag is helemaal vrijblijvend: ik neem contact met je op en samen bekijken we de mogelijkheden.
        </p>
      </div>

      {m.isSuccess ? (
        <div role="status" className="rounded-2xl bg-surface p-10">
          <h2 className="text-2xl">Bedankt voor je aanvraag!</h2>
          <p className="mt-3 text-foreground/80">Ik heb je bericht goed ontvangen en laat zo snel mogelijk iets weten.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <Field label="Naam" name="name" error={errors["name"]}>
            <input id="name" name="name" autoComplete="name" maxLength={100} className={field} />
          </Field>
          <Field label="E-mailadres" name="email" error={errors["email"]}>
            <input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={field} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Type activiteit" name="activityType" error={errors["activityType"]}>
              <select id="activityType" name="activityType" defaultValue="" className={field}>
                <option value="" disabled>Kies…</option>
                {activityTypes.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </Field>
            <Field label="Datum (indien gekend)" name="eventDate" error={errors["eventDate"]}>
              <input id="eventDate" name="eventDate" type="date" className={field} />
            </Field>
          </div>
          <Field label="Bericht" name="message" error={errors["message"]}>
            <textarea id="message" name="message" rows={6} maxLength={2000} className={field} />
          </Field>
          {m.isError && <p role="alert" className="text-sm text-destructive">Er ging iets mis bij het versturen. Probeer het later opnieuw.</p>}
          <button type="submit" disabled={m.isPending} className="rounded-full bg-primary px-8 py-3.5 font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60">
            {m.isPending ? "Bezig met versturen…" : "Verstuur aanvraag"}
          </button>
        </form>
      )}
    </section>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-bold text-primary">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
    </div>
  );
}
