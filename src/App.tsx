import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import Layout from "@/components/Layout";
import Index from "./pages/Index";

const ServicesPage = lazy(() => import("@/components/pages/ServicesPage"));
const WorkPage = lazy(() => import("@/components/pages/WorkPage"));
const CaseStudyPage = lazy(() => import("@/components/pages/CaseStudyPage"));
const CarbonPage = lazy(() => import("@/components/pages/CarbonPage"));
const AboutPage = lazy(() => import("@/components/pages/AboutPage"));
const InsightsPage = lazy(() => import("@/components/pages/InsightsPage"));
const ArticlePage = lazy(() => import("@/components/pages/ArticlePage"));
const ContactPage = lazy(() => import("@/components/pages/ContactPage"));
const NotFoundPage = lazy(() => import("@/components/pages/NotFoundPage"));

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider defaultTheme="dark">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Index />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/work/:slug" element={<CaseStudyPage />} />
                <Route path="/carbon" element={<CarbonPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/insights/:slug" element={<ArticlePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;

