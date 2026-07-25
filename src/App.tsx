import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import SiteNav from "./components/shared/SiteNav";
import FloatingWaitlistCTA from "./components/shared/FloatingWaitlistCTA";
import CommandPalette from "./components/shared/CommandPalette";
import CursorReactor from "./components/shared/CursorReactor";
import PageProgressRail from "./components/shared/PageProgressRail";
import Landing from "./pages/Landing";

const Regulus = lazy(() => import("./pages/Regulus"));
const VoidSim = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const InternalLogin = lazy(() => import("./pages/InternalLogin"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-regulus-surface"><div className="h-6 w-6 animate-spin rounded-full border-2 border-regulus-gold border-t-transparent" /></div>}>
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/regulus" element={<Regulus />} />
            <Route path="/voidsim" element={<VoidSim />} />
            <Route path="/about" element={<About />} />
            <Route path="/internal-access" element={<InternalLogin />} />
            <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SiteNav />
          <AnimatedRoutes />
          <FloatingWaitlistCTA />
          <CommandPalette />
          <PageProgressRail />
          <CursorReactor />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
