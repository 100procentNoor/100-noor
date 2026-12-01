import { z } from "zod";
import { activityTypes } from "@/content/site";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Vul je naam in").max(100),
  email: z.string().trim().email("Vul een geldig e-mailadres in").max(255),
  activityType: z.enum(activityTypes, { message: "Kies een type activiteit" }),
  eventDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal("")),
  message: z.string().trim().min(1, "Schrijf een kort bericht").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
