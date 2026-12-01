import { createServerFn } from "@tanstack/react-start";
import { reviewSchema } from "./review-schema";

/** Enkel goedgekeurde reviews worden getoond. */
export const getApprovedReviews = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("reviews")
    .select("id, name, rating, message, created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) {
    console.error("reviews load failed", error.message);
    return [];
  }
  return data;
});

/** Nieuwe reviews worden opgeslagen als niet-goedgekeurd. */
export const submitReview = createServerFn({ method: "POST" })
  .inputValidator((d) => reviewSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("reviews").insert({ name: data.name, rating: data.rating, message: data.message, approved: false });
    if (error) {
      console.error("review insert failed", error.message);
      throw new Error("Je review kon niet verstuurd worden.");
    }
    return { ok: true };
  });
