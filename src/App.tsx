import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { toast } from "@/hooks/use-toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loading } from "@/components/ui/loading";
import hero1 from "@/assets/optimized/hero-1.webp";
import heroNew from "@/assets/optimized/hero-new.webp";
import worldEducation from "@/assets/optimized/world-education.webp";
import sports from "@/assets/optimized/sports.webp";
import library from "@/assets/optimized/library.webp";

import ErrorBoundary from "@/components/ui/ErrorBoundary";
import { CommandPalette } from "@/components/ui/command-palette";

import Index from "./pages/Index";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Facilities from "./pages/Facilities";
import Events from "./pages/Events";
import Announcements from "./pages/Announcements";
import Admissions from "./pages/Admissions";
import TeacherApplications from "./pages/TeacherApplications";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Documents from "./pages/Documents";
import Admin from "./pages/Admin";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";


import OccasionMotionPlayer from "@/components/festive/OccasionMotionPlayer";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/academics" element={<Academics />} />
      <Route path="/facilities" element={<Facilities />} />
      <Route path="/events" element={<Events />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/admissions" element={<Admissions />} />
      <Route path="/teacher-applications" element={<TeacherApplications />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/documents" element={<Documents />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [showFestiveModal, setShowFestiveModal] = useState(false);

  // Show festive Dussehra celebration on load (respecting "don't show again today")
  useEffect(() => {
    if (!showSplash) {
      const todayStr = new Date().toISOString().split("T")[0];
      const dismissedDate = localStorage.getItem("ias_dussehra_dismissed_date");
      if (dismissedDate !== todayStr) {
        const timer = setTimeout(() => {
          setShowFestiveModal(true);
        }, 500); // Smooth entrance after splash screen
        return () => clearTimeout(timer);
      }
    }
  }, [showSplash]);

  // Preload hero images during splash screen
  useEffect(() => {
    if (showSplash) {
      const heroImages = [hero1, heroNew, worldEducation, sports, library];
      heroImages.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }
  }, [showSplash]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1800); // 1.8 seconds snappy splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider attribute="class" enableSystem={false} defaultTheme="light">
            <TooltipProvider>
              <Toaster />
              <Sonner />

            {showSplash ? (
              <Loading key="splash" isSplash />
            ) : (
              <div>
                <BrowserRouter>
                  <CommandPalette />
                  <AnimatedRoutes />
                  <OccasionMotionPlayer
                    isOpen={showFestiveModal}
                    onClose={() => setShowFestiveModal(false)}
                  />
                </BrowserRouter>
              </div>
            )}

          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  </ErrorBoundary>
  );
};

export default App;


