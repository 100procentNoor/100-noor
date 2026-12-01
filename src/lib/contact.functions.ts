import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      activity_type: data.activityType,
      event_date: data.eventDate || null,
      message: data.message,
    });
    if (error) {
      console.error("contact insert failed", error.message);
      throw new Error("Je aanvraag kon niet verstuurd worden. Probeer het later opnieuw.");
    }
    return { ok: true };
  });
