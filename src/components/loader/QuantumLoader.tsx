import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuantumScene } from "./useQuantumScene";
import { useLoader } from "@/context/LoaderContext";

/* ==========================================================
   1. DECRYPT TEXT COMPONENT (Fixes "Cannot find name" error)
   ========================================================== */
const DecryptText = ({ text, onComplete }: { text: string; onComplete: () => void }) => {
  const [displayText, setDisplayText] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text.split("").map((l, i) => (i < iteration ? text[i] : chars[Math.floor(Math.random() * chars.length)])).join("")
      );
      if (iteration >= text.length) {
        clearInterval(interval);
        setTimeout(onComplete, 1200); 
      }
      iteration += 1 / 3;
    }, 40);
    return () => clearInterval(interval);
  }, [text, onComplete]);

  return (
    <span className="font-mono text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">
      {displayText}
    </span>
  );
};

/* ==========================================================
   2. MAIN LOADER COMPONENT
   ========================================================== */
export default function QuantumLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isWelcomed, isReady, startWelcome, setIndexReady } = useLoader();

  useEffect(() => {
    if (canvasRef.current && !isReady) {
      // Pass isWelcomed to the scene to trigger the background chip fade-out
      const cleanup = useQuantumScene(canvasRef.current, isWelcomed);
      
      // Start the welcome text phase after 4 seconds of photonic processing
      const timer = isWelcomed ? null : setTimeout(startWelcome, 4000); 
      
      return () => {
        if (cleanup) cleanup();
        if (timer) clearTimeout(timer);
      };
    }
  }, [isReady, isWelcomed, startWelcome]);

  return (
    <AnimatePresence>
      {!isReady && (
        <motion.div 
          exit={{ opacity: 0 }} 
          className="fixed inset-0 z-[100] bg-[#010101] flex items-center justify-center"
        >
          {/* WebGL Photonic CPU Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
          
          {/* Welcome Text Overlay - Chip fades out when this mounts */}
          {isWelcomed && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 text-center"
            >
              <h2 className="text-white text-5xl md:text-7xl font-extralight tracking-tighter">
                <DecryptText text="Welcome to APQNAI" onComplete={setIndexReady} />
              </h2>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}