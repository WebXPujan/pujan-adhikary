
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Index from "./pages/Index";
import Projects from "./pages/Projects";
import Experiments from "./pages/Experiments";
import ProjectDetail from "./pages/ProjectDetail";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";

const ReceiptPrinterPreview = import.meta.env.DEV
  ? React.lazy(() => import("./components/ui/mwml-preview").then(module => ({ default: module.MwmlPreview })))
  : null;

// Create the query client
const queryClient = new QueryClient();

// Page transition variants - updated for slide up effect
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20, // Start slightly below
  },
  in: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
  out: {
    opacity: 0,
    y: -10, // Slight upward exit for smoothness
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
};

// Wrap each page with motion.div for transitions
const PageTransition = ({ children, fadeOnly = false }: { children: React.ReactNode; fadeOnly?: boolean }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={fadeOnly ? {
      initial: { opacity: 0 },
      in: { opacity: 1, transition: { duration: 0.4 } },
      out: { opacity: 0, transition: { duration: 0.3 } },
    } : pageVariants}
    className="w-full h-full"
  >
    {children}
  </motion.div>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AnimatePresence mode="wait">
          <Routes>
            {ReceiptPrinterPreview && <Route path="/mwml-preview" element={<React.Suspense fallback={<p>Loading preview…</p>}><ReceiptPrinterPreview /></React.Suspense>} />}
            <Route path="/" element={<PageTransition><Index /></PageTransition>} />
            <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
            <Route path="/experiments" element={<PageTransition><Experiments /></PageTransition>} />
            <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
            <Route path="/blog/:slug" element={<PageTransition><BlogPost /></PageTransition>} />
            <Route path="/project/:id" element={<PageTransition fadeOnly><ProjectDetail /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/portfolio" element={<Navigate to="/projects" />} />
            <Route path="/experience" element={<Navigate to="/#experience" />} />
            <Route path="/skills" element={<Navigate to="/#skills" />} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
