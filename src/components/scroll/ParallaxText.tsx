// import { useRef } from "react";
// import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// interface ParallaxTextProps {
//   children: string;
//   baseVelocity?: number;
// }

// export function ParallaxText({ children, baseVelocity = 5 }: ParallaxTextProps) {
//   const ref = useRef<HTMLDivElement>(null);
  
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"],
//   });

//   const x = useTransform(scrollYProgress, [0, 1], [0, -baseVelocity * 100]);
//   const smoothX = useSpring(x, { stiffness: 100, damping: 30 });

//   return (
//     <div ref={ref} className="overflow-hidden py-8">
//       <motion.div
//         style={{ x: smoothX }}
//         className="flex whitespace-nowrap gap-8"
//       >
//         {Array.from({ length: 4 }).map((_, i) => (
//           <span
//             key={i}
//             className="text-6xl md:text-8xl font-bold text-foreground/5 uppercase tracking-widest"
//           >
//             {children}
//           </span>
//         ))}
//       </motion.div>
//     </div>
//   );
// }



import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ParallaxTextProps {
  children: string;
  baseVelocity?: number;
}

export function ParallaxText({ children, baseVelocity = 5 }: ParallaxTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track scroll progress specifically for the light beam sweep
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Movement of the text
  const x = useTransform(scrollYProgress, [0, 1], [0, -baseVelocity * 100]);
  const smoothX = useSpring(x, { stiffness: 100, damping: 30 });

  // Movement of the light highlight (0% to 100% across the text)
  const lightPosition = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="overflow-hidden py-12 border-y border-white/5 bg-black/20">
      <motion.div
        style={{ x: smoothX }}
        className="flex whitespace-nowrap gap-12"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.span
            key={i}
            className="text-6xl md:text-8xl font-bold uppercase tracking-tighter"
            style={{
              // Gray base with a White highlight center
              backgroundImage: `linear-gradient(90deg, #1a1a1a 0%, #ffffff 50%, #1a1a1a 100%)`,
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundPositionX: lightPosition, // Links highlight to scroll
            }}
          >
            {children}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}