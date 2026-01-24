import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface StickySectionProps {
  children: ReactNode;
  height?: string;
  className?: string;
}

export function StickySection({
  children,
  height = "300vh",
  className = "",
}: StickySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} style={{ height }} className={`relative ${className}`}>
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {children}
      </div>
    </div>
  );
}

interface StickyContentProps {
  children: ReactNode;
  index: number;
  total: number;
}

export function StickyContent({ children, index, total }: StickyContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const segmentSize = 1 / total;
  const start = index * segmentSize;
  const end = (index + 1) * segmentSize;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ amount: 0.5 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
}
