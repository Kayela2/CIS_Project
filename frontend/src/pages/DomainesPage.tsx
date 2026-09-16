import { useQuery } from "@tanstack/react-query";

import { AxesGrid } from "@/components/sections/AxesGrid";
import { getAxes } from "@/features/axes/api";
import { useLocale } from "@/lib/i18n";

export default function DomainesPage() {
  const locale = useLocale();
  const { data: axes = [] } = useQuery({ queryKey: ["axes"], queryFn: () => getAxes() });

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-cis-blue">
        {locale === "en" ? "Our areas of intervention" : "Nos domaines d'intervention"}
      </h1>
      <div className="mt-8">
        <AxesGrid axes={axes} locale={locale} />
      </div>
    </section>
  );
}
