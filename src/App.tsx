import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import StarTrail from "@/components/StarTrail";
import ScrollProgress from "@/components/ScrollProgress";
import { PaletteProvider } from "@/components/PaletteProvider";
import { useEffect } from "react";

const queryClient = new QueryClient();

const ThemeReady = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    document.documentElement.classList.add("theme-ready");
  }, []);
  return <>{children}</>;
};

const App = () => (
  <PaletteProvider>
    <ThemeReady>
      <ScrollProgress />
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
      <StarTrail />
    </ThemeReady>
  </PaletteProvider>
);

export default App;
