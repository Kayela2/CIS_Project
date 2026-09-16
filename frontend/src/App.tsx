import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";

import { LocaleLayout } from "@/components/layout/LocaleLayout";
import { defaultLocale } from "@/lib/i18n";
import ActualiteDetailPage from "@/pages/ActualiteDetailPage";
import ActualitesPage from "@/pages/ActualitesPage";
import AProposPage from "@/pages/AProposPage";
import AxeDetailPage from "@/pages/AxeDetailPage";
import ContactPage from "@/pages/ContactPage";
import DomainesPage from "@/pages/DomainesPage";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";
import ProjetDetailPage from "@/pages/ProjetDetailPage";
import ProjetsPage from "@/pages/ProjetsPage";
import PublicationsPage from "@/pages/PublicationsPage";
import RessourcesPage from "@/pages/RessourcesPage";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to={`/${defaultLocale}`} replace />} />
          <Route path="/:locale" element={<LocaleLayout />}>
            <Route index element={<HomePage />} />
            <Route path="a-propos" element={<AProposPage />} />
            <Route path="domaines" element={<DomainesPage />} />
            <Route path="domaines/:slug" element={<AxeDetailPage />} />
            <Route path="projets" element={<ProjetsPage />} />
            <Route path="projets/:slug" element={<ProjetDetailPage />} />
            <Route path="publications" element={<PublicationsPage />} />
            <Route path="actualites" element={<ActualitesPage />} />
            <Route path="actualites/:slug" element={<ActualiteDetailPage />} />
            <Route path="ressources" element={<RessourcesPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}
