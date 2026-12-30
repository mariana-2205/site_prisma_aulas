import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type RequestKind } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { cn } from "@/lib/utils";

type Props = {
  kind: RequestKind;
  /** Horário ou livro escolhido; vai junto com o pedido. */
  details?: string;
  submitLabel?: string;
  successText?: string;
  compact?: boolean;
  tone?: "light" | "dark";
  className?: string;
};

export function RequestForm({
  kind,
  details,
  submitLabel = "Enviar mensagem",
  successText = "Recebemos sua mensagem. O retorno chega pelo e-mail informado.",
  compact = false,
  tone = "light",
  className,
}: Props) {
  const uid = useId();
  const submit = useServerFn(submitContact);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => {
      if (res.ok) setSent(true);
      else toast.error("Não foi possível enviar agora. Tente de novo em instantes.");
    },
    onError: () => toast.error("Não foi possível enviar agora. Tente de novo em instantes."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = (key: string) => {
      const v = fd.get(key);
      return typeof v === "string" && v.trim() !== "" ? v : undefined;
    };
    const phone = text("phone");
    const message = text("message");
    const trap = text("website");
    const parsed = contactSchema.safeParse({
      kind,
      name: text("name") ?? "",
      email: text("email") ?? "",
      ...(phone ? { phone } : {}),
      ...(message ? { message } : {}),
      ...(details ? { details } : {}),
      ...(trap ? { trap } : {}),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");
        next[field] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  const dark = tone === "dark";
  const fieldClass = dark
    ? "border-ink-foreground/25 bg-ink-foreground/10 text-ink-foreground placeholder:text-ink-foreground/55"
    : "bg-background";
  const labelClass = dark ? "text-ink-foreground" : "";

  if (sent) {
    return (
      <div
        role="status"
        className={cn(
          "flex flex-col items-start gap-3 rounded-2xl border p-6",
          dark ? "border-ink-foreground/25 text-ink-foreground" : "border-border bg-secondary",
          className,
        )}
      >
        <CheckCircle2 className="size-8 text-brand-orange" aria-hidden="true" />
        <p className="font-display text-xl font-bold">Pedido enviado!</p>
        <p className={dark ? "text-ink-foreground/80" : "text-muted-foreground"}>{successText}</p>
        <Button type="button" variant="outline" className="rounded-full text-foreground" onClick={() => setSent(false)}>
          Enviar outro
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("grid gap-4", className)}>
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div className="grid gap-1.5">
          <Label htmlFor={`${uid}-name`} className={labelClass}>
            Nome
          </Label>
          <Input id={`${uid}-name`} name="name" autoComplete="name" className={fieldClass} aria-invalid={!!errors["name"]} />
          {errors["name"] && <p className="text-sm font-medium text-brand-orange">{errors["name"]}</p>}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${uid}-email`} className={labelClass}>
            E-mail
          </Label>
          <Input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            aria-invalid={!!errors["email"]}
          />
          {errors["email"] && <p className="text-sm font-medium text-brand-orange">{errors["email"]}</p>}
        </div>
      </div>
      {!compact && (
        <div className="grid gap-1.5">
          <Label htmlFor={`${uid}-phone`} className={labelClass}>
            Telefone (opcional)
          </Label>
          <Input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </div>
      )}
      <div className="grid gap-1.5">
        <Label htmlFor={`${uid}-message`} className={labelClass}>
          {kind === "contato" ? "Mensagem" : "Observações (opcional)"}
        </Label>
        <Textarea id={`${uid}-message`} name="message" rows={compact ? 3 : 4} className={fieldClass} />
      </div>
      {/* Campo invisível para barrar robôs */}
      <div className="hidden" aria-hidden="true">
        <label>
          Site
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Button type="submit" variant="hot" size="lg" className="rounded-full justify-self-start" disabled={mutation.isPending}>
        {mutation.isPending ? "Enviando..." : submitLabel}
      </Button>
    </form>
  );
}
