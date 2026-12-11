import { useEffect, useRef } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/context/LanguageContext";
import { LenisProvider } from "@/lib/LenisProvider";
import { detectLangFromPath, getSiteConfig, normalizeRoutePath } from "@/config/site";
import { findRouteByPath, getNotFoundRoute } from "@/seo/routes";
import { applyClientMetadata, buildPageMetadata } from "@/seo/metadata";
import Home from "@/pages/Home";
import ServiceDetailPage from "@/pages/ServiceDetailPage";
import IndustryDetailPage from "@/pages/IndustryDetailPage";
import LocationDetailPage from "@/pages/LocationDetailPage";
import ResourceDetailPage from "@/pages/ResourceDetailPage";
import { ServicesHubPage, IndustriesHubPage, ResourcesHubPage } from "@/pages/HubPages";
import {
  AboutPage,
  ContactPage,
  FaqPage,
  PrivacyPolicyPage,
  TermsPage,
} from "@/pages/StandardPages";
import NotFound from "@/pages/not-found";

function RouteEffects() {
  const [location] = useLocation();
  const prevEnglishPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const normalized = normalizeRoutePath(location || "/");
    if (location !== normalized && !location.includes("?")) {
      window.history.replaceState(null, "", normalized);
    }
    const lang = detectLangFromPath(normalized);
    const route = findRouteByPath(normalized) ?? getNotFoundRoute(lang);
    const meta = buildPageMetadata(route, getSiteConfig());
    applyClientMetadata(meta);

    const prevEnglish = prevEnglishPathRef.current;
    prevEnglishPathRef.current = route.englishPath;
    if (prevEnglish !== null && prevEnglish !== route.englishPath) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location]);

  return null;
}

function AppRoutes() {
  return (
    <Switch>
      {/* English Routes */}
      <Route path="/" component={Home} />
      <Route path="/services" component={ServicesHubPage} />
      <Route path="/services/" component={ServicesHubPage} />
      <Route path="/services/:slug">
        {(params) => <ServiceDetailPage slug={params.slug} />}
      </Route>
      <Route path="/services/:slug/">
        {(params) => <ServiceDetailPage slug={params.slug} />}
      </Route>

      <Route path="/industries" component={IndustriesHubPage} />
      <Route path="/industries/" component={IndustriesHubPage} />
      <Route path="/industries/:slug">
        {(params) => <IndustryDetailPage slug={params.slug} />}
      </Route>
      <Route path="/industries/:slug/">
        {(params) => <IndustryDetailPage slug={params.slug} />}
      </Route>

      <Route path="/locations/:slug">
        {(params) => <LocationDetailPage slug={params.slug} />}
      </Route>
      <Route path="/locations/:slug/">
        {(params) => <LocationDetailPage slug={params.slug} />}
      </Route>

      <Route path="/resources" component={ResourcesHubPage} />
      <Route path="/resources/" component={ResourcesHubPage} />
      <Route path="/resources/:slug">
        {(params) => <ResourceDetailPage slug={params.slug} />}
      </Route>
      <Route path="/resources/:slug/">
        {(params) => <ResourceDetailPage slug={params.slug} />}
      </Route>

      <Route path="/about" component={AboutPage} />
      <Route path="/about/" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/contact/" component={ContactPage} />
      <Route path="/faq" component={FaqPage} />
      <Route path="/faq/" component={FaqPage} />
      <Route path="/privacy-policy" component={PrivacyPolicyPage} />
      <Route path="/privacy-policy/" component={PrivacyPolicyPage} />
      <Route path="/terms-and-conditions" component={TermsPage} />
      <Route path="/terms-and-conditions/" component={TermsPage} />

      {/* Arabic Routes */}
      <Route path="/ar" component={Home} />
      <Route path="/ar/" component={Home} />
      <Route path="/ar/services" component={ServicesHubPage} />
      <Route path="/ar/services/" component={ServicesHubPage} />
      <Route path="/ar/services/:slug">
        {(params) => <ServiceDetailPage slug={params.slug} />}
      </Route>
      <Route path="/ar/services/:slug/">
        {(params) => <ServiceDetailPage slug={params.slug} />}
      </Route>

      <Route path="/ar/industries" component={IndustriesHubPage} />
      <Route path="/ar/industries/" component={IndustriesHubPage} />
      <Route path="/ar/industries/:slug">
        {(params) => <IndustryDetailPage slug={params.slug} />}
      </Route>
      <Route path="/ar/industries/:slug/">
        {(params) => <IndustryDetailPage slug={params.slug} />}
      </Route>

      <Route path="/ar/locations/:slug">
        {(params) => <LocationDetailPage slug={params.slug} />}
      </Route>
      <Route path="/ar/locations/:slug/">
        {(params) => <LocationDetailPage slug={params.slug} />}
      </Route>

      <Route path="/ar/resources" component={ResourcesHubPage} />
      <Route path="/ar/resources/" component={ResourcesHubPage} />
      <Route path="/ar/resources/:slug">
        {(params) => <ResourceDetailPage slug={params.slug} />}
      </Route>
      <Route path="/ar/resources/:slug/">
        {(params) => <ResourceDetailPage slug={params.slug} />}
      </Route>

      <Route path="/ar/about" component={AboutPage} />
      <Route path="/ar/about/" component={AboutPage} />
      <Route path="/ar/contact" component={ContactPage} />
      <Route path="/ar/contact/" component={ContactPage} />
      <Route path="/ar/faq" component={FaqPage} />
      <Route path="/ar/faq/" component={FaqPage} />
      <Route path="/ar/privacy-policy" component={PrivacyPolicyPage} />
      <Route path="/ar/privacy-policy/" component={PrivacyPolicyPage} />
      <Route path="/ar/terms-and-conditions" component={TermsPage} />
      <Route path="/ar/terms-and-conditions/" component={TermsPage} />

      <Route component={NotFound} />
    </Switch>
  );
}

export function App({ ssrPath }: { ssrPath?: string }) {
  const base =
    typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL.replace(/\/$/, "")
      : "";
  const forcedLang = ssrPath ? detectLangFromPath(ssrPath) : undefined;

  return (
    <LenisProvider>
      <TooltipProvider>
        <WouterRouter base={base} ssrPath={ssrPath}>
          <LanguageProvider forcedLang={forcedLang}>
            <RouteEffects />
            <AppRoutes />
          </LanguageProvider>
        </WouterRouter>
      </TooltipProvider>
    </LenisProvider>
  );
}

export default App;
