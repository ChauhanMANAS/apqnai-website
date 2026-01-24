import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  parallaxSpeed?: number;
  fadeIn?: boolean;
  scaleIn?: boolean;
  slideFrom?: "left" | "right" | "bottom";
}

export function ScrollSection({
  children,
  className,
  parallaxSpeed = 0,
  fadeIn = true,
  scaleIn = false,
  slideFrom,
}: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100 * parallaxSpeed, -100 * parallaxSpeed]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  
  const getSlideTransform = () => {
    switch (slideFrom) {
      case "left":
        return useTransform(scrollYProgress, [0, 0.3], [-100, 0]);
      case "right":
        return useTransform(scrollYProgress, [0, 0.3], [100, 0]);
      case "bottom":
        return useTransform(scrollYProgress, [0, 0.3], [50, 0]);
      default:
        return useTransform(scrollYProgress, [0, 1], [0, 0]);
    }
  };

  const slideX = slideFrom === "left" || slideFrom === "right" ? getSlideTransform() : 0;
  const slideY = slideFrom === "bottom" ? getSlideTransform() : 0;

  return (
    <motion.div
      ref={ref}
      style={{
        y: parallaxSpeed ? y : 0,
        opacity: fadeIn ? opacity : 1,
        scale: scaleIn ? scale : 1,
        x: slideX,
        ...(slideFrom === "bottom" && { y: slideY }),
      }}
      className={cn("relative", className)}
    >
      {children}
    </motion.div>
  );
}
