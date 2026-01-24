import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import About from "./pages/About";
import Technology from "./pages/Technology";
import SDK from "./pages/SDK";
import Research from "./pages/Research";
import Roadmap from "./pages/Roadmap";
import Docs from "./pages/Docs";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import NeuralScene from "@/components/NeuralScene";
import { useEffect, useState } from "react";
import { set } from "date-fns";

const queryClient = new QueryClient();

const App = () => {
  const [nnOpacity, setNnOpacity] = useState(1);
  const [nnSpeed, setNnSpeed] = useState(1);
  const [nnMorph, setNnMorph] = useState(0);


  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNnOpacity(1);
          setNnSpeed(1.5);
          setNnMorph(entry.intersectionRatio);
        } else {
          setNnSpeed(0.5);
          setNnOpacity(0);
          setNnMorph(0);
        }
        // Visible when hero is at least 20% in view
        setNnOpacity(entry.isIntersecting ? 1 : 0);
      },
      {
        threshold: Array.from({ length: 20 }, (_, i) => i / 20),
      }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        {/* GLOBAL 3D NEURAL BACKGROUND */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <NeuralScene opacity={nnOpacity} />
        </div>

        {/* APP UI */}
        <div style={{ position: "relative", zIndex: 10 }}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/sdk" element={<SDK />} />
              <Route path="/research" element={<Research />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/docs" element={<Docs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;