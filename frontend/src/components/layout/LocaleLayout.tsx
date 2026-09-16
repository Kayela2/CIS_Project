import { Navigate, Outlet, useParams } from "react-router-dom";

import { defaultLocale, LocaleProvider, locales, type Locale } from "@/lib/i18n";

import { Footer } from "./Footer";
import { Header } from "./Header";

export function LocaleLayout() {
  const { locale } = useParams<{ locale: string }>();

  if (!locale || !locales.includes(locale as Locale)) {
    return <Navigate to={`/${defaultLocale}`} replace />;
  }

  return (
    <LocaleProvider locale={locale as Locale}>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </LocaleProvider>
  );
}
