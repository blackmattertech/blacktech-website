import { lazy, Suspense, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { SiteLoadContext } from "./context/SiteLoadContext";
import SocialSpreadCard from "./components/SocialSpreadCard";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import LoadingScreen from "./components/LoadingScreen";
import OrbisLabsVideoSection from "./components/OrbisLabsVideoSection";
import ServicesSection from "./components/ServicesSection";
import { shouldSkipIntroLoader } from "./hooks/useSkipIntroLoader";

const PrinciplesSection = lazy(
  () => import("./components/PrinciplesSection"),
);
const SystemsCollectionSection = lazy(
  () => import("./components/SystemsCollectionSection"),
);
const PhilosophySection = lazy(
  () => import("./components/PhilosophySection"),
);
const SpaceCTASection = lazy(() => import("./components/SpaceCTASection"));
const HomeBlogsSection = lazy(
  () => import("./components/HomeBlogsSection"),
);
const SplineFooterSection = lazy(
  () => import("./components/SplineFooterSection"),
);

function SectionFallback() {
  return <div className="min-h-[50vh] bg-black" aria-hidden />;
}

export default function Index() {
  const reduce = useReducedMotion() ?? false;
  const skipIntro = shouldSkipIntroLoader();
  const [isLoading, setIsLoading] = useState(!reduce && !skipIntro);
  const [siteReady, setSiteReady] = useState(reduce || skipIntro);

  useEffect(() => {
    if (reduce || skipIntro) {
      setIsLoading(false);
      setSiteReady(true);
    }
  }, [reduce, skipIntro]);

  const handleLoadComplete = () => {
    setIsLoading(false);
    setSiteReady(true);
  };

  return (
    <SiteLoadContext.Provider value={siteReady}>
      {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      <div className="min-h-screen bg-black text-white">
        <OrbisLabsVideoSection />
        {siteReady ? <SocialSpreadCard /> : null}

        <AboutSection />
        <Suspense fallback={<SectionFallback />}>
          <PrinciplesSection />
        </Suspense>
        <ServicesSection />
        <Suspense fallback={<SectionFallback />}>
          <SystemsCollectionSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <PhilosophySection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <SpaceCTASection />
        </Suspense>
        <ContactSection />
        <Suspense fallback={<SectionFallback />}>
          <HomeBlogsSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <SplineFooterSection />
        </Suspense>
      </div>
    </SiteLoadContext.Provider>
  );
}
