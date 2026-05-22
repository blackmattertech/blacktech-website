import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ConsentAwareAnalytics from "./components/ConsentAwareAnalytics";
import DeferredWidgets from "./components/DeferredWidgets";
import { SeoProvider } from "./components/PageSeo";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./Index";

const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const PoliciesPage = lazy(() => import("./pages/PoliciesPage"));
const TagUnlimitedErpCaseStudyPage = lazy(
  () => import("./pages/TagUnlimitedErpCaseStudyPage"),
);

function RouteFallback() {
  return (
    <div
      className="flex min-h-dvh items-center justify-center bg-black text-sm text-white/60"
      aria-busy="true"
    >
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SeoProvider>
        <ScrollToTop />
        <ConsentAwareAnalytics />
        <DeferredWidgets />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/policies" element={<PoliciesPage />} />
            <Route
              path="/case-studies/tag-unlimited-erp"
              element={<TagUnlimitedErpCaseStudyPage />}
            />
          </Routes>
        </Suspense>
      </SeoProvider>
    </BrowserRouter>
  );
}
