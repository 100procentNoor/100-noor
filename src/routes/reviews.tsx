import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { getApprovedReviews, submitReview } from "@/lib/reviews.functions";
import { reviewSchema } from "@/lib/review-schema";
import { site } from "@/content/site";

const reviewsQuery = queryOptions({ queryKey: ["reviews"], queryFn: () => getApprovedReviews() });

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews – 100%Noor" },
      { name: "description", content: "Lees wat ouders en organisatoren vertellen over hun feestje of workshop met 100%Noor, en laat zelf een review achter." },
      { property: "og:title", content: "Reviews – 100%Noor" },
      { property: "og:description", content: "Lees wat ouders en organisatoren vertellen over 100%Noor, en laat zelf een review achter." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery),
  errorComponent: () => <p className="mx-auto max-w-6xl px-5 pt-16">De reviews konden niet geladen worden.</p>,
  notFoundComponent: () => <p className="mx-auto max-w-6xl px-5 pt-16">Niet gevonden.</p>,
  component: Page,
});

const field = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-hidden transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";
const cardColors = ["bg-brand-yellow", "bg-brand-lilac/30", "bg-brand-green/20", "bg-brand-orange/25"];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1 text-brand-orange" aria-label={`${n} op 5 sterren`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`size-5 ${i <= n ? "fill-current" : "opacity-30"}`} />)}
    </div>
  );
}

function Page() {
  const { data: reviews } = useSuspenseQuery(reviewsQuery);
  const send = useServerFn(submitReview);
  const m = useMutation({ mutationFn: send });
  const [rating, setRating] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = reviewSchema.safeParse({ ...Object.fromEntries(fd), rating });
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
    <section className="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
      <p className="font-script text-2xl text-brand-orange">{site.slogan}</p>
      <h1 className="mt-4 text-5xl md:text-7xl">Wat anderen vertellen</h1>

      {reviews.length === 0 ? (
        <p className="mt-8 text-lg text-foreground/80">Hier verschijnen binnenkort de eerste reviews. Was jij er al bij? Laat hieronder iets weten!</p>
      ) : (
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <li key={r.id} className={`rounded-[2rem] p-8 ${cardColors[i % cardColors.length]}`}>
              <Stars n={r.rating} />
              <p className="mt-4 text-lg leading-relaxed text-foreground">“{r.message}”</p>
              <p className="mt-4 font-script text-2xl text-primary">{r.name}</p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-20 rounded-[2rem] bg-surface p-8 md:p-12">
        <h2 className="text-4xl">laat een review achter</h2>
        {m.isSuccess ? (
          <p role="status" className="mt-6 text-lg">Dankjewel voor je review! Ik lees hem eerst even na en zet hem daarna online.</p>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-8 max-w-2xl space-y-5">
            <div>
              <label htmlFor="name" className="text-sm font-bold text-primary">Naam</label>
              <input id="name" name="name" maxLength={80} className={field} />
              {errors["name"] && <p className="mt-1.5 text-sm text-destructive">{errors["name"]}</p>}
            </div>
            <fieldset>
              <legend className="text-sm font-bold text-primary">Aantal sterren</legend>
              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button key={i} type="button" onClick={() => setRating(i)} aria-label={`${i} ${i === 1 ? "ster" : "sterren"}`} aria-pressed={rating === i} className="text-brand-orange">
                    <Star className={`size-8 ${i <= rating ? "fill-current" : ""}`} />
                  </button>
                ))}
              </div>
              {errors["rating"] && <p className="mt-1.5 text-sm text-destructive">{errors["rating"]}</p>}
            </fieldset>
            <div>
              <label htmlFor="message" className="text-sm font-bold text-primary">Je review</label>
              <textarea id="message" name="message" rows={5} maxLength={1000} className={field} />
              {errors["message"] && <p className="mt-1.5 text-sm text-destructive">{errors["message"]}</p>}
            </div>
            {m.isError && <p role="alert" className="text-sm text-destructive">Er ging iets mis bij het versturen. Probeer het later opnieuw.</p>}
            <button type="submit" disabled={m.isPending} className="rounded-full bg-brand-orange px-8 py-3.5 font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60">
              {m.isPending ? "Bezig met versturen…" : "Verstuur review"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
