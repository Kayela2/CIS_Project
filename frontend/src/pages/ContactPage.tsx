import { Mail, MapPin, Phone, UserPlus } from "lucide-react";
import { useState } from "react";

import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { envoyerDemandeAdhesion, envoyerDemandeContact } from "@/features/contact/api";
import { useLocale } from "@/lib/i18n";

const ADRESSE = "Quartier Mendong, Yaoundé, Cameroun";

export default function ContactPage() {
  const locale = useLocale();
  const [statutContact, setStatutContact] = useState<"idle" | "envoi" | "ok" | "erreur">("idle");
  const [statutAdhesion, setStatutAdhesion] = useState<"idle" | "envoi" | "ok" | "erreur">("idle");

  async function onSubmitContact(formData: FormData) {
    setStatutContact("envoi");
    try {
      await envoyerDemandeContact({
        nom_complet: String(formData.get("nom_complet")),
        email: String(formData.get("email")),
        organisation: String(formData.get("organisation") || "") || undefined,
        telephone: String(formData.get("telephone") || "") || undefined,
        objet: String(formData.get("objet")),
        message: String(formData.get("message")),
        consentement: formData.get("consentement") === "on",
        site_web: String(formData.get("site_web") || ""), // honeypot
      });
      setStatutContact("ok");
    } catch {
      setStatutContact("erreur");
    }
  }

  async function onSubmitAdhesion(formData: FormData) {
    setStatutAdhesion("envoi");
    try {
      await envoyerDemandeAdhesion({
        nom_complet: String(formData.get("nom_complet")),
        email: String(formData.get("email")),
        telephone: String(formData.get("telephone") || "") || undefined,
        motivation: String(formData.get("motivation")),
        site_web: String(formData.get("site_web") || ""),
      });
      setStatutAdhesion("ok");
    } catch {
      setStatutAdhesion("erreur");
    }
  }

  return (
    <>
      <Breadcrumb locale={locale} items={[{ label: "Contact" }]} />

      <section className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold text-cis-blue">Contact</h1>
        <p className="mt-2 text-slate-600">
          {locale === "en"
            ? "Get in touch with our team, submit a partnership request or an application to join."
            : "Prenez attache avec notre équipe, déposez une demande de partenariat ou une candidature."}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <form action={onSubmitContact} className="space-y-4 lg:col-span-2">
            <input
              name="nom_complet"
              required
              placeholder={locale === "en" ? "Full name" : "Nom complet"}
              className="w-full rounded-md border border-slate-300 px-4 py-2.5"
            />
            <input name="email" type="email" required placeholder="Email" className="w-full rounded-md border border-slate-300 px-4 py-2.5" />
            <input
              name="organisation"
              placeholder={locale === "en" ? "Organisation (optional)" : "Organisation (optionnel)"}
              className="w-full rounded-md border border-slate-300 px-4 py-2.5"
            />
            <input
              name="telephone"
              placeholder={locale === "en" ? "Phone (optional)" : "Téléphone (optionnel)"}
              className="w-full rounded-md border border-slate-300 px-4 py-2.5"
            />
            <select name="objet" required className="w-full rounded-md border border-slate-300 px-4 py-2.5">
              <option value="">{locale === "en" ? "Subject of your request" : "Objet de votre demande"}</option>
              <option value="Partenariat">{locale === "en" ? "Partnership" : "Partenariat"}</option>
              <option value="Presse">{locale === "en" ? "Press" : "Presse"}</option>
              <option value="Autre">{locale === "en" ? "Other" : "Autre"}</option>
            </select>
            <textarea
              name="message"
              required
              placeholder={locale === "en" ? "Your message" : "Votre message"}
              rows={5}
              className="w-full rounded-md border border-slate-300 px-4 py-2.5"
            />

            {/* Honeypot anti-spam — invisible pour un humain, F7 */}
            <input name="site_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <label className="flex items-start gap-2 text-sm text-slate-600">
              <input name="consentement" type="checkbox" required className="mt-1" />
              {locale === "en"
                ? "I agree that the submitted data will be processed in accordance with the privacy policy."
                : "J'accepte que les données transmises soient traitées conformément à la politique de confidentialité."}
            </label>

            <Button type="submit">
              {statutContact === "envoi" ? "…" : locale === "en" ? "Send message" : "Envoyer le message"}
            </Button>
            {statutContact === "ok" && (
              <p className="text-sm text-emerald-700">{locale === "en" ? "Message sent, thank you." : "Message envoyé, merci."}</p>
            )}
            {statutContact === "erreur" && (
              <p className="text-sm text-red-700">
                {locale === "en" ? "Something went wrong, please try again." : "Une erreur est survenue, réessayez."}
              </p>
            )}
          </form>

          <Card className="h-fit space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {locale === "en" ? "Head office" : "Siège & coordonnées"}
            </p>

            <div className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-cis-blue" />
              <div>
                <p className="text-sm text-slate-700">{ADRESSE}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADRESSE)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-cis-blue hover:underline"
                >
                  {locale === "en" ? "Open in Google Maps →" : "Ouvrir dans Google Maps →"}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone size={20} className="mt-0.5 shrink-0 text-cis-blue" />
              <a href="tel:+237677673665" className="text-sm text-slate-700 hover:text-cis-blue">
                +237 677 673 665
              </a>
            </div>
            <div className="flex gap-3">
              <Mail size={20} className="mt-0.5 shrink-0 text-cis-blue" />
              <a href="mailto:contact@challengesinitiative.org" className="text-sm text-slate-700 hover:text-cis-blue">
                contact@challengesinitiative.org
              </a>
            </div>
          </Card>
        </div>

        {/* F7 — bulletin d'adhésion (article 3 du règlement intérieur), formulaire réel branché sur /adhesion */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-cis-blueLight/40 p-8">
          <div className="flex items-center gap-2 text-cis-blue">
            <UserPlus size={20} />
            <p className="text-xs font-semibold uppercase tracking-wide">
              {locale === "en" ? "Membership" : "Adhésion"}
            </p>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-cis-blue">
            {locale === "en" ? "Become a member of Challenges Initiative Solutions" : "Devenir membre de Challenges Initiative Solutions"}
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            {locale === "en"
              ? "Submit your application below — a member of our team will get back to you with the admission procedure defined in our internal regulations."
              : "Déposez votre candidature ci-dessous — un membre de notre équipe reviendra vers vous avec la procédure d'admission prévue par notre règlement intérieur."}
          </p>

          <form action={onSubmitAdhesion} className="mt-6 grid max-w-2xl gap-4 sm:grid-cols-2">
            <input
              name="nom_complet"
              required
              placeholder={locale === "en" ? "Full name" : "Nom complet"}
              className="w-full rounded-md border border-slate-300 px-4 py-2.5 sm:col-span-1"
            />
            <input name="email" type="email" required placeholder="Email" className="w-full rounded-md border border-slate-300 px-4 py-2.5 sm:col-span-1" />
            <input
              name="telephone"
              placeholder={locale === "en" ? "Phone (optional)" : "Téléphone (optionnel)"}
              className="w-full rounded-md border border-slate-300 px-4 py-2.5 sm:col-span-2"
            />
            <textarea
              name="motivation"
              required
              placeholder={locale === "en" ? "Why do you want to join CIS?" : "Pourquoi souhaitez-vous rejoindre le CIS ?"}
              rows={4}
              className="w-full rounded-md border border-slate-300 px-4 py-2.5 sm:col-span-2"
            />
            <input name="site_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="sm:col-span-2">
              <Button type="submit" variant="secondary">
                {statutAdhesion === "envoi" ? "…" : locale === "en" ? "Submit my application" : "Envoyer ma candidature"}
              </Button>
              {statutAdhesion === "ok" && (
                <p className="mt-2 text-sm text-emerald-700">
                  {locale === "en" ? "Application sent, thank you." : "Candidature envoyée, merci."}
                </p>
              )}
              {statutAdhesion === "erreur" && (
                <p className="mt-2 text-sm text-red-700">
                  {locale === "en" ? "Something went wrong, please try again." : "Une erreur est survenue, réessayez."}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
