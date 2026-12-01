import { z } from "zod";

export const reviewSchema = z.object({
  name: z.string().trim().min(1, "Vul je naam in.").max(80, "Maximaal 80 tekens."),
  rating: z.coerce.number().int().min(1, "Kies een aantal sterren.").max(5, "Kies een aantal sterren."),
  message: z.string().trim().min(5, "Schrijf een korte review.").max(1000, "Maximaal 1000 tekens."),
});
export type ReviewInput = z.infer<typeof reviewSchema>;
