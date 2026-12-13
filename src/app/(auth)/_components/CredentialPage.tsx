"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

type CredentialDemoPageProps = {
  mode: "login" | "register";
};

const highlights = [
  "Ferramentas rápidas disponíveis sem cadastro",
  "Uma experiência clara para participantes e organizadores",
  "Meus títulos permanece separado do Dashboard",
];

export function CredentialPage({ mode }: CredentialDemoPageProps) {
  const isRegister = mode === "register";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const router = useRouter();

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setFeedback(null);
    setPasswordError(null);

    const form = event.currentTarget;
    const values = new FormData(form);

    const email = values.get("email")?.toString() ?? "";
    const password = values.get("password")?.toString() ?? "";

    if (isRegister) {
      const confirmation =
        values.get("password-confirmation")?.toString() ?? "";

      if (password !== confirmation) {
        setPasswordError(
          "As senhas não coincidem. Confira os dois campos.",
        );
        return;
      }
    }

    try {
      setIsSubmitting(true);

      if (isRegister) {
        const { error } =
          await authClient.signUp.email({
            email,
            password,
            name: values.get("name")?.toString() ?? "",
          });

        if (error) {
          setFeedback(error.message ?? "Não foi possível concluir a operação.");
          return;
        }

        setFeedback("Conta criada com sucesso.");
      } else {
        const { error } =
          await authClient.signIn.email({
            email,
            password,
          });

        if (error) {
          setFeedback(error.message ?? "Não foi possível concluir a operação.");
          return;
        }

        setFeedback("Login realizado com sucesso.");
      }

      form.reset();

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error(error);

      setFeedback(
        "Ocorreu um erro inesperado. Tente novamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function clearFeedback() {
    if (feedback) setFeedback(null);
    if (passwordError) setPasswordError(null);
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main className="px-4 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-16" id="conteudo">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(25rem,0.88fr)] lg:items-stretch lg:gap-8">
          <aside className="relative isolate flex min-h-96 flex-col justify-between overflow-hidden rounded-[2rem] bg-forest p-7 text-paper sm:min-h-112 sm:p-10 lg:min-h-152 lg:p-12">
            <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 size-72 rounded-full border border-green/20 sm:size-96" />
            <div aria-hidden="true" className="absolute -right-5 -top-5 -z-10 size-52 rounded-full border border-green/15 sm:size-72" />
            <div aria-hidden="true" className="absolute -bottom-28 -left-20 -z-10 size-64 rounded-full bg-green/10 blur-3xl sm:size-80" />

            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-green">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-green" />
                {isRegister ? "Seu espaço no Raffle" : "Acesso Raffle"}
              </p>
              <h1 className="mt-8 max-w-xl font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl lg:mt-12 lg:text-6xl">
                {isRegister ? "Ideias boas merecem um lugar para acontecer." : "Sorteios mais claros começam por aqui."}
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-paper/75 sm:text-base">
                {isRegister
                  ? "Esta tela apresenta como poderia ser o cadastro no Raffle. Por enquanto, nenhuma conta é criada."
                  : "Esta tela apresenta o fluxo de entrada do Raffle. Por enquanto, não existe autenticação ou sessão."}
              </p>
            </div>

            <ul className="mt-10 grid gap-4 border-t border-paper/15 pt-7 sm:grid-cols-1">
              {highlights.map((highlight) => (
                <li className="flex items-start gap-3 text-sm leading-6 text-paper/85" key={highlight}>
                  <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-green text-forest">
                    <svg className="size-3" fill="none" viewBox="0 0 16 16">
                      <path d="m3.5 8 3 3 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                    </svg>
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </aside>

          <section aria-labelledby="credential-form-title" className="flex items-center justify-center rounded-[2rem] border border-forest/10 bg-white px-5 py-9 shadow-sm shadow-forest/5 sm:px-10 sm:py-12 lg:px-12">
            <div className="w-full max-w-md">
              <div className="mb-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest/55">
                  {isRegister ? "Cadastro demonstrativo" : "Acesso demonstrativo"}
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tighter text-forest sm:text-4xl" id="credential-form-title">
                  {isRegister ? "Criar conta" : "Entrar"}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {isRegister
                    ? "Preencha os campos para testar a validação do formulário."
                    : "Informe um e-mail e uma senha para testar a validação do formulário."}
                </p>
              </div>

              <form autoComplete="off" className="grid gap-5" onInput={clearFeedback} onSubmit={handleSubmit}>
                {isRegister && (

                  <div className="grid gap-2">
                    <label className="text-sm font-semibold text-forest" htmlFor="credential-name">Nome Completo</label>
                    <Input
                      autoComplete="off"
                      className="h-12 rounded-xl border-forest/15 bg-paper px-4 text-sm focus-visible:border-forest"
                      id="credential-name"
                      maxLength={254}
                      name="name"
                      placeholder="Insira seu nome completo"
                      required
                      type="name"
                    />
                  </div>
                )}


                <div className="grid gap-2">
                  <label className="text-sm font-semibold text-forest" htmlFor="credential-email">E-mail</label>
                  <Input
                    autoComplete="off"
                    className="h-12 rounded-xl border-forest/15 bg-paper px-4 text-sm focus-visible:border-forest"
                    id="credential-email"
                    maxLength={254}
                    name="email"
                    placeholder="voce@exemplo.com"
                    required
                    type="email"
                  />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-semibold text-forest" htmlFor="credential-password">Senha</label>
                  <Input
                    autoComplete="off"
                    className="h-12 rounded-xl border-forest/15 bg-paper px-4 text-sm focus-visible:border-forest"
                    id="credential-password"
                    maxLength={128}
                    minLength={isRegister ? 8 : undefined}
                    name="password"
                    placeholder={isRegister ? "Pelo menos 8 caracteres" : "Digite sua senha"}
                    required
                    type="password"
                  />
                  {isRegister && <p className="text-xs leading-5 text-muted-foreground">Use no mínimo 8 caracteres.</p>}
                </div>

                {isRegister && (
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold text-forest" htmlFor="credential-password-confirmation">Confirmar senha</label>
                    <Input
                      aria-describedby={passwordError ? "password-confirmation-error" : undefined}
                      aria-invalid={passwordError ? true : undefined}
                      autoComplete="off"
                      className="h-12 rounded-xl border-forest/15 bg-paper px-4 text-sm focus-visible:border-forest"
                      id="credential-password-confirmation"
                      maxLength={128}
                      minLength={8}
                      name="password-confirmation"
                      placeholder="Digite a senha novamente"
                      required
                      type="password"
                    />
                    {passwordError && (
                      <p className="text-sm font-medium text-destructive" id="password-confirmation-error" role="alert">
                        {passwordError}
                      </p>
                    )}
                  </div>
                )}

                {feedback && (
                  <p className="rounded-2xl border border-forest/10 bg-green-soft px-4 py-3 text-sm leading-6 text-forest" role="status">
                    {feedback}
                  </p>
                )}

                <Button
                  className="mt-1 h-12 w-full rounded-full bg-forest text-sm font-bold text-white hover:bg-forest-deep"
                  disabled={isSubmitting}
                  type="submit"
                >
                  {isSubmitting
                    ? "Aguarde..."
                    : isRegister
                      ? "Criar conta"
                      : "Entrar"}
                </Button>
              </form>

              <p className="mt-6 rounded-2xl bg-paper px-4 py-3 text-xs leading-5 text-forest/75">
                Demonstração apenas: o Raffle não envia nem armazena estes dados e não cria conta ou sessão.
              </p>

              <p className="mt-7 text-center text-sm text-muted-foreground">
                {isRegister ? "Já tem uma conta?" : "Ainda não tem uma conta?"}{" "}
                <a className="font-bold text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest" href={isRegister ? "/entrar" : "/cadastro"}>
                  {isRegister ? "Entrar" : "Criar conta"}
                </a>
              </p>

              {!isRegister && (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  A recuperação de senha não está disponível nesta demonstração.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
