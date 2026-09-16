import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { inscrireNewsletter } from "@/features/contact/api";
import { useTranslations } from "@/lib/i18n";

export function NewsletterForm() {
  const t = useTranslations("home");
  const [email, setEmail] = useState("");
  const [statut, setStatut] = useState<"idle" | "envoi" | "ok" | "erreur">("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatut("envoi");
    try {
      await inscrireNewsletter(email);
      setStatut("ok");
      setEmail("");
    } catch {
      setStatut("erreur");
    }
  }

  return (
    <section className="bg-cis-blueLight py-16">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2 className="text-2xl font-bold text-cis-blue">{t("newsletterTitle")}</h2>
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre.email@exemple.com"
            className="rounded-md border border-slate-300 px-4 py-2.5 sm:w-80"
          />
          <Button type="submit">{statut === "envoi" ? "…" : "S'inscrire"}</Button>
        </form>
        {statut === "ok" && <p className="mt-3 text-sm text-emerald-700">Email de confirmation envoyé.</p>}
        {statut === "erreur" && <p className="mt-3 text-sm text-red-700">Une erreur est survenue, réessayez.</p>}
      </div>
    </section>
  );
}
