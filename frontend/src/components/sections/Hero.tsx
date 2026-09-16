import { motion } from "framer-motion";

import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { useTranslations } from "@/lib/i18n";
import type { Stats } from "@/types";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero({ locale, stats }: { locale: string; stats: Stats }) {
  const t = useTranslations("home");

  return (
    <section className="relative overflow-hidden bg-cis-blue">
      {/* Photo plein cadre en arrière-plan + dégradé sombre superposé, même
          technique et même image que le hero de HEARTH (public/images/screen.png). */}
      <img src="/images/hero-accueil.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-cis-blue via-cis-blue/95 to-cis-blue/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-cis-blue via-transparent to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 py-28 sm:py-36">
        <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-xl">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-100 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cis-accent" />
            {locale === "en" ? "Research & data science" : "Recherche & science des données"}
          </motion.span>

          <motion.h1 variants={fadeUp} className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t("heroTitle")}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-slate-200">
            {t("heroSubtitle")}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <Button to={`/${locale}/projets`}>{t("ctaProjets")}</Button>
            <Button to={`/${locale}/contact`} variant="ghost" className="border-white text-white hover:bg-white/10">
              {t("ctaContact")}
            </Button>
          </motion.div>
        </motion.div>

        {/* Carte flottante en verre — même esprit que la carte glassmorphism
            de HEARTH, mais avec de vraies statistiques calculées en direct. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 inline-flex flex-wrap gap-8 rounded-2xl border border-white/15 bg-white/10 px-8 py-5 backdrop-blur-md sm:mt-4 sm:absolute sm:bottom-10 sm:right-4 lg:right-10"
        >
          {[
            { valeur: stats.nb_projets, libelle: locale === "en" ? "Projects" : "Projets" },
            { valeur: stats.nb_publications, libelle: "Publications" },
            { valeur: stats.nb_axes, libelle: locale === "en" ? "Areas" : "Axes" },
          ].map((item) => (
            <div key={item.libelle} className="text-center">
              <p className="text-2xl font-bold text-white">
                <Counter value={item.valeur} />
              </p>
              <p className="text-xs text-slate-300">{item.libelle}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
