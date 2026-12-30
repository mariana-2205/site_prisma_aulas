import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar na área do aluno | Prisma Aulas" },
      { name: "description", content: "Entre para ver suas aulas agendadas e seus livros alugados na Prisma Aulas." },
      { property: "og:title", content: "Entrar na área do aluno | Prisma Aulas" },
      { property: "og:description", content: "Acesse suas aulas agendadas e seus livros alugados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Quem já entrou (ou acabou de voltar do Google) vai direto para a área do aluno.
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) void navigate({ to: "/area-do-aluno", replace: true });
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) void navigate({ to: "/area-do-aluno", replace: true });
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [navigate]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    if (!email || password.length < 8) {
      toast.error("Informe seu e-mail e uma senha com pelo menos 8 caracteres.");
      return;
    }
    setBusy(true);
    setNotice(null);
    if (mode === "entrar") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) toast.error("E-mail ou senha incorretos, ou e-mail ainda não confirmado.");
    } else {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      if (error) toast.error("Não foi possível criar a conta. Verifique os dados e tente de novo.");
      else if (!data.session) setNotice("Conta criada! Abra o link que enviamos para o seu e-mail para confirmar e entrar.");
    }
    setBusy(false);
  }

  async function onGoogle() {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) {
      toast.error("Não foi possível entrar com o Google.");
      setBusy(false);
      return;
    }
    if (result.redirected) return;
    void navigate({ to: "/area-do-aluno", replace: true });
  }

  return (
    <section className="bg-cream py-16">
      <div className="container-site max-w-md">
        <div className="rounded-3xl bg-card p-8 shadow-soft">
          <h1 className="text-3xl font-extrabold">Área do aluno</h1>
          <p className="mt-2 text-muted-foreground">
            Entre com o mesmo e-mail usado nos pedidos para ver suas aulas agendadas e livros alugados.
          </p>

          <Tabs value={mode} onValueChange={(v) => setMode(v === "criar" ? "criar" : "entrar")} className="mt-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="entrar">Entrar</TabsTrigger>
              <TabsTrigger value="criar">Criar conta</TabsTrigger>
            </TabsList>
          </Tabs>

          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="auth-email">E-mail</Label>
              <Input id="auth-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="auth-password">Senha</Label>
              <Input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={mode === "entrar" ? "current-password" : "new-password"}
                minLength={8}
                required
              />
            </div>
            <Button type="submit" variant="hot" size="lg" className="rounded-full" disabled={busy}>
              {mode === "entrar" ? "Entrar" : "Criar conta"}
            </Button>
          </form>

          {notice && (
            <p role="status" className="mt-4 rounded-2xl bg-accent p-4 text-sm font-medium text-accent-foreground">
              {notice}
            </p>
          )}

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            ou
            <span className="h-px flex-1 bg-border" />
          </div>

          <Button
            type="button"
            onClick={onGoogle}
            disabled={busy}
            className="h-11 w-full gap-2.5 rounded-full border border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1F1F1F] shadow-none hover:bg-[#F2F2F2]"
          >
            <GoogleLogo />
            Continuar com o Google
          </Button>
        </div>
      </div>
    </section>
  );
}
