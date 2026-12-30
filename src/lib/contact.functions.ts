import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema, kindLabels } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { kind, name, email, phone, message, details, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      kind,
      name,
      email,
      phone: phone || null,
      message: message || null,
      details: details || null,
    });
    if (error) {
      console.error("contact_submissions insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // robô: guardado, sem e-mail

    const lines = [
      `Nome: ${name}`,
      `E-mail: ${email}`,
      phone ? `Telefone: ${phone}` : null,
      details ? `Detalhes: ${details}` : null,
      message ? `\n${message}` : null,
    ].filter((l): l is string => l !== null);

    const result = await notifyOwner(
      { subject: `Prisma Aulas: ${kindLabels[kind]}`, text: lines.join("\n"), replyTo: email },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
