import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ParallaxTextProps {
  children: string;
  baseVelocity?: number;
}

export function ParallaxText({ children, baseVelocity = 5 }: ParallaxTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -baseVelocity * 100]);
  const smoothX = useSpring(x, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className="overflow-hidden py-8">
      <motion.div
        style={{ x: smoothX }}
        className="flex whitespace-nowrap gap-8"
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="text-6xl md:text-8xl font-bold text-foreground/5 uppercase tracking-widest"
          >
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
