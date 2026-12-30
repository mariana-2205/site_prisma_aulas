import { z } from "zod";

export const requestKinds = ["contato", "aula_experimental", "aluguel_livro"] as const;
export type RequestKind = (typeof requestKinds)[number];

export const contactSchema = z.object({
  kind: z.enum(requestKinds),
  name: z.string().trim().min(2, "Informe seu nome").max(120),
  email: z.string().trim().toLowerCase().email("E-mail inválido").max(200),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(2000).optional(),
  details: z.string().trim().max(300).optional(),
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const kindLabels: Record<RequestKind, string> = {
  contato: "Mensagem de contato",
  aula_experimental: "Pedido de aula experimental",
  aluguel_livro: "Pedido de aluguel de livro",
};
