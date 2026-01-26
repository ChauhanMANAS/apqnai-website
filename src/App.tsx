// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Index from "./pages/Index";
// import About from "./pages/About";
// import Technology from "./pages/Technology";
// import SDK from "./pages/SDK";
// import Research from "./pages/Research";
// import Roadmap from "./pages/Roadmap";
// import Docs from "./pages/Docs";
// import Contact from "./pages/Contact";
// import NotFound from "./pages/NotFound";

// import NeuralScene from "@/components/NeuralScene";
// import { useEffect, useState } from "react";

// import { LoaderProvider, useLoader } from "@/context/LoaderContext";
// import  QuantumLoader from "@/components/loader/QuantumLoader";

// const queryClient = new QueryClient();

// /* ---------------- Render Gate ---------------- */

// function AppContent() {
//   const { isReady } = useLoader();

//   // Do NOT render the app until loader is finished
//   if (!isReady) return null;

//   return (
//     <>
//       {/* GLOBAL 3D NEURAL BACKGROUND */}
//       <div
//         style={{
//           position: "fixed",
//           inset: 0,
//           zIndex: 0,
//           pointerEvents: "none",
//         }}
//       >
//         <NeuralScene />
//       </div>

//       {/* APP UI */}
//       <div style={{ position: "relative", zIndex: 10 }}>
//         <BrowserRouter>
//           <Routes>
//             <Route path="/" element={<Index />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/technology" element={<Technology />} />
//             <Route path="/sdk" element={<SDK />} />
//             <Route path="/research" element={<Research />} />
//             <Route path="/roadmap" element={<Roadmap />} />
//             <Route path="/docs" element={<Docs />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </BrowserRouter>
//       </div>
//     </>
//   );
// }

// /* ---------------- Root ---------------- */

// export default function App() {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <LoaderProvider>
//           <Toaster />
//           <Sonner />

//           {/* LOADER (always mounted first) */}
//           <QuantumLoader />

//           {/* GATED APP */}
//           <AppContent />
//         </LoaderProvider>
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// }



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

import { LoaderProvider, useLoader } from "@/context/LoaderContext";
import QuantumLoader from "@/components/loader/QuantumLoader";

const queryClient = new QueryClient();

function AppContent() {
  const { isReady } = useLoader();

  // App remains null until the loader is finished
  if (!isReady) return null;

  return (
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
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LoaderProvider>
          <Toaster />
          <Sonner />
          <QuantumLoader />
          <AppContent />
        </LoaderProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}