import { createContext, useContext, useState } from "react";

type LoaderContextType = {
  isLoading: boolean;    // Active WebGL Scene
  isWelcomed: boolean;   // Welcome Text Phase
  isReady: boolean;      // Landing on Index
  startWelcome: () => void;
  setIndexReady: () => void;
};

const LoaderContext = createContext<LoaderContextType | null>(null);

export function LoaderProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isWelcomed, setIsWelcomed] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const startWelcome = () => {
    setIsLoading(false);
    setIsWelcomed(true);
  };

  const setIndexReady = () => {
    requestAnimationFrame(() => {
      setIsReady(true);
    });
  };

  return (
    <LoaderContext.Provider value={{ isLoading, isWelcomed, isReady, startWelcome, setIndexReady }}>
      {children}
    </LoaderContext.Provider>
  );
}

// Ensure 'export' is here to fix the import error
export function useLoader() {
  const ctx = useContext(LoaderContext);
  if (!ctx) throw new Error("useLoader must be used within LoaderProvider");
  return ctx;
}