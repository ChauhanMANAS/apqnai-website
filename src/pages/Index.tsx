// import { useRef } from "react";
// import { Link } from "react-router-dom";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { ArrowRight, Cpu, Zap, Database, GitBranch, Layers } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Layout } from "@/components/layout/Layout";
// import { Section, SectionHeader } from "@/components/ui/section";
// import { TechCard } from "@/components/ui/tech-card";
// import { Scene3D } from "@/components/3d/Scene3D";
// import { ScrollSection } from "@/components/scroll/ScrollSection";
// import { ScrollReveal } from "@/components/scroll/ScrollReveal";
// import { ScrollProgress } from "@/components/scroll/ScrollProgress";
// import { ParallaxText } from "@/components/scroll/ParallaxText";

// // PhotonicChipScroll removed as it moved to Technology.tsx

// const techStack = [
//   {
//     icon: <Cpu className="w-6 h-6" />,
//     title: "Photonic Quantum Circuits",
//     description: "Native photonic hardware integration with programmable waveguide architectures for quantum computation.",
//   },
//   {
//     icon: <Zap className="w-6 h-6" />,
//     title: "Quantum-Neural Hybrids",
//     description: "Unified frameworks combining quantum circuit expressivity with neural network learning capabilities.",
//   },
//   {
//     icon: <Database className="w-6 h-6" />,
//     title: "Layout-Aware Compilation",
//     description: "CAD-to-GDS compilation pipeline with physical constraint optimization and noise modeling.",
//   },
//   {
//     icon: <GitBranch className="w-6 h-6" />,
//     title: "Hardware-Software Co-Design",
//     description: "Tight integration between algorithm development and hardware implementation for optimal performance.",
//   },
// ];

// const roadmapPhases = [
//   { phase: "Phase 1", title: "Simulation Framework", status: "completed" },
//   { phase: "Phase 2", title: "Prototyping", status: "active" },
//   { phase: "Phase 3", title: "Tape-out Readiness", status: "upcoming" },
//   { phase: "Phase 4", title: "SDK Stabilization", status: "upcoming" },
// ];

// export default function Index() {
//   const heroRef = useRef<HTMLDivElement>(null);
//   const { scrollYProgress: heroProgress } = useScroll({
//     target: heroRef,
//     offset: ["start start", "end start"],
//   });
  
//   const heroY = useTransform(heroProgress, [0, 1], [0, 200]);
//   const heroOpacity = useTransform(heroProgress, [0, 0.5], [1, 0]);
//   const heroScale = useTransform(heroProgress, [0, 0.5], [1, 0.9]);

//   return (
//     <Layout>
//       <ScrollProgress />
      
//       {/* 1. HERO SECTION */}
//       <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
//         <motion.div
//           style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
//           className="container mx-auto px-6 relative z-10"
//         >
//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
//             className="max-w-4xl"
//           >
//             <motion.span
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2, duration: 0.6 }}
//               className="inline-block text-foreground/60 text-sm font-medium uppercase tracking-widest mb-6 border border-foreground/20 px-4 py-2 rounded-full backdrop-blur-sm"
//             >
//               Advanced Photonic Quantum-Neural AI
//             </motion.span>

//             <motion.h1
//               className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-8"
//             >
//               Engineering <span className="gradient-text">Quantum-Native</span> Intelligence on Photonic Hardware
//             </motion.h1>

//             <motion.p className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
//               A research-driven initiative building foundational quantum AI systems
//               through rigorous hardware–software co-design on photonic architectures.
//             </motion.p>

//             <div className="flex flex-wrap gap-4">
//               <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 px-8 group">
//                 <Link to="/technology">
//                   Explore Architecture
//                   <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </Button>
//               <Button asChild variant="outline" size="lg" className="border-foreground/30 hover:bg-foreground/10 px-8">
//                 <Link to="/docs">View Documentation</Link>
//               </Button>
//             </div>
//           </motion.div>
//         </motion.div>

//         <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
//           <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
//             <motion.div className="w-1 h-2 bg-foreground/50 rounded-full" />
//           </motion.div>
//         </motion.div>
//       </section>

//       <ParallaxText baseVelocity={3}>QUANTUM • PHOTONIC • NEURAL • AI •</ParallaxText>

//       {/* 2. ABOUT SECTION - Updated with Neuromorphic Grid */}
//       <Section className="relative overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <Scene3D variant="neurons" className="opacity-20" />
//         </div>
        
//         <div className="relative z-10">
//           <ScrollReveal>
//             <SectionHeader
//               subtitle="About"
//               title="What is APQNAI?"
//               description="APQNAI represents a long-term research initiative focused on developing commercial-grade quantum AI operating systems."
//             />
//           </ScrollReveal>
          
//           <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
//             <ScrollReveal direction="left" delay={0.2}>
//               <div className="space-y-6">
//                 <p className="text-muted-foreground leading-relaxed">
//                   Unlike conventional approaches, APQNAI designs quantum-native AI systems from 
//                   first principles with photonic circuits at their core.
//                 </p>
//                 <Link to="/about" className="inline-flex items-center text-foreground hover:text-foreground/80 transition-colors font-medium group">
//                   Learn more about our mission
//                   <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//             </ScrollReveal>
            
//             {/* Visual Placeholder: Replaced PhotonicChipScroll with interactive Neuromorphic Card */}
//             <ScrollReveal direction="right" delay={0.4}>
//               <div className="relative h-80 rounded-xl overflow-hidden border border-border bg-card/10 backdrop-blur-md group">
//                 <div className="absolute inset-0 opacity-40 group-hover:opacity-100 transition-opacity duration-700">
//                   <Scene3D variant="neurons" />
//                 </div>
//                 <div className="absolute bottom-4 left-4">
//                   <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-mono">
//                     <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
//                     Neural Pulse Active
//                   </div>
//                 </div>
//               </div>
//             </ScrollReveal>
//           </div>
//         </div>
//       </Section>

//       <ParallaxText baseVelocity={-2}>HARDWARE • SOFTWARE • INTEGRATION •</ParallaxText>

//       {/* 3. TECHNOLOGY SECTION */}
//       <Section>
//         <ScrollReveal>
//           <SectionHeader
//             subtitle="Technology"
//             title="Core Technology Stack"
//             description="A vertically integrated platform spanning photonic hardware, quantum circuits, and AI algorithms."
//           />
//         </ScrollReveal>
        
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {techStack.map((tech, index) => (
//             <ScrollReveal key={tech.title} delay={index * 0.1} direction="up">
//               <TechCard icon={tech.icon} title={tech.title} description={tech.description} />
//             </ScrollReveal>
//           ))}
//         </div>
//       </Section>

//       {/* 4. RESEARCH SECTION */}
//       <Section className="relative overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <Scene3D variant="flux" className="opacity-20" />
//         </div>
//         <div className="relative z-10">
//           <ScrollReveal>
//             <SectionHeader subtitle="Research" title="Research Focus" description="Fundamental advances across quantum computing and photonics." />
//           </ScrollReveal>
//           <div className="grid md:grid-cols-3 gap-8 mt-12">
//             {[
//               { icon: Layers, title: "Quantum Algorithms", desc: "Development of photonic-native quantum algorithms." },
//               { icon: Cpu, title: "Hardware Design", desc: "Photonic integrated circuit design with programmable waveguides." },
//               { icon: Database, title: "Error Mitigation", desc: "Comprehensive noise modeling and mitigation." },
//             ].map((item, index) => (
//               <ScrollReveal key={item.title} delay={index * 0.15} direction="up">
//                 <motion.div className="p-8 rounded-xl bg-card/50 backdrop-blur border border-border group hover:border-foreground/30 transition-all duration-300" whileHover={{ y: -5 }}>
//                   <item.icon className="w-10 h-10 text-foreground mb-4" />
//                   <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
//                   <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
//                 </motion.div>
//               </ScrollReveal>
//             ))}
//           </div>
//         </div>
//       </Section>

//       <ParallaxText baseVelocity={2}>SIMULATION • PROTOTYPE • PRODUCTION •</ParallaxText>

//       {/* 5. ROADMAP SECTION */}
//       <Section>
//         <ScrollReveal>
//           <SectionHeader subtitle="Roadmap" title="Development Roadmap" description="A phased approach to commercial systems." />
//         </ScrollReveal>
//         <div className="relative max-w-4xl mx-auto">
//           <motion.div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-foreground/20" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.5 }} />
//           {roadmapPhases.map((phase, index) => (
//             <ScrollSection key={phase.phase} fadeIn parallaxSpeed={0.1}>
//               <motion.div initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`relative flex items-center mb-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
//                 <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
//                   <span className="text-foreground/60 text-sm font-medium">{phase.phase}</span>
//                   <h3 className="text-lg font-semibold text-foreground mt-1">{phase.title}</h3>
//                   <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-foreground/10">{phase.status}</span>
//                 </div>
//               </motion.div>
//             </ScrollSection>
//           ))}
//         </div>
//       </Section>

//       {/* 6. CTA SECTION */}
//       <Section className="relative overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <Scene3D variant="particles" className="opacity-30" />
//         </div>
//         <ScrollReveal>
//           <div className="relative z-10 text-center max-w-3xl mx-auto">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Ready to Explore Quantum-Native AI?</h2>
//             <div className="flex flex-wrap justify-center gap-4">
//               <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 px-8 group">
//                 <Link to="/docs">View Documentation <ArrowRight className="ml-2 h-5 w-5" /></Link>
//               </Button>
//             </div>
//           </div>
//         </ScrollReveal>
//       </Section>
//     </Layout>
//   );
// }


import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Cpu, Zap, Database, GitBranch, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";
import { TechCard } from "@/components/ui/tech-card";
import { Scene3D } from "@/components/3d/Scene3D";
import { ScrollSection } from "@/components/scroll/ScrollSection";
import { ScrollReveal } from "@/components/scroll/ScrollReveal";
import { ScrollProgress } from "@/components/scroll/ScrollProgress";
import { ParallaxText } from "@/components/scroll/ParallaxText";
import NeuralScene from "@/components/NeuralScene"; // Localized background import

const techStack = [
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Photonic Quantum Circuits",
    description: "Native photonic hardware integration with programmable waveguide architectures for quantum computation.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Quantum-Neural Hybrids",
    description: "Unified frameworks combining quantum circuit expressivity with neural network learning capabilities.",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Layout-Aware Compilation",
    description: "CAD-to-GDS compilation pipeline with physical constraint optimization and noise modeling.",
  },
  {
    icon: <GitBranch className="w-6 h-6" />,
    title: "Hardware-Software Co-Design",
    description: "Tight integration between algorithm development and hardware implementation for optimal performance.",
  },
];

const roadmapPhases = [
  { phase: "Phase 1", title: "Simulation Framework", status: "completed" },
  { phase: "Phase 2", title: "Prototyping", status: "active" },
  { phase: "Phase 3", title: "Tape-out Readiness", status: "upcoming" },
  { phase: "Phase 4", title: "SDK Stabilization", status: "upcoming" },
];

export default function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const heroY = useTransform(heroProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(heroProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(heroProgress, [0, 0.5], [1, 0.9]);

  return (
    <Layout>
      <ScrollProgress />
      
      {/* 1. HERO SECTION: Background is local and scrolls with content */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Localized 3D Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <NeuralScene />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#010101]" />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
          className="container mx-auto px-6 relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-4xl"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block text-foreground/60 text-sm font-medium uppercase tracking-widest mb-6 border border-foreground/20 px-4 py-2 rounded-full backdrop-blur-sm"
            >
              Advanced Photonic Quantum-Neural AI
            </motion.span>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-8"
            >
              Engineering <span className="gradient-text">Quantum-Native</span> Intelligence on Photonic Hardware
            </motion.h1>

            <motion.p className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
              A research-driven initiative building foundational quantum AI systems
              through rigorous hardware–software co-design.
            </motion.p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 px-8 group">
                <Link to="/technology">
                  Explore Architecture
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-foreground/30 hover:bg-foreground/10 px-8">
                <Link to="/docs">View Documentation</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1 h-2 bg-foreground/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      <ParallaxText baseVelocity={3}>QUANTUM • PHOTONIC • NEURAL • AI •</ParallaxText>

      {/* 2. ABOUT SECTION: Clean background with Neuromorphic card */}
      <Section className="relative overflow-hidden">
        <div className="relative z-10">
          <ScrollReveal>
            <SectionHeader
              subtitle="About"
              title="What is APQNAI?"
              description="Developing commercial-grade quantum AI operating systems through photonic hardware integration."
            />
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
            <ScrollReveal direction="left" delay={0.2}>
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Unlike conventional approaches, APQNAI designs quantum-native AI systems from 
                  first principles with photonic circuits at their core.
                </p>
                <Link to="/about" className="inline-flex items-center text-foreground hover:text-foreground/80 transition-colors font-medium group">
                  Learn more about our mission
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
            
            {/* Visual Replacement for the Chip: Lightweight Neuromorphic Grid */}
            <ScrollReveal direction="right" delay={0.4}>
              <div className="relative h-80 rounded-xl overflow-hidden border border-border bg-card/10 backdrop-blur-md group">
                <div className="absolute inset-0 opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                  <Scene3D variant="neurons" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-mono">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    Neural Pulse Active
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Section>

      <ParallaxText baseVelocity={-2}>HARDWARE • SOFTWARE • INTEGRATION •</ParallaxText>

      {/* 3. TECHNOLOGY SECTION */}
      <Section>
        <ScrollReveal>
          <SectionHeader subtitle="Technology" title="Core Technology Stack" description="A vertically integrated platform spanning hardware and AI." />
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => (
            <ScrollReveal key={tech.title} delay={index * 0.1} direction="up">
              <TechCard icon={tech.icon} title={tech.title} description={tech.description} />
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* 4. RESEARCH SECTION */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Scene3D variant="flux" className="opacity-20" />
        </div>
        <div className="relative z-10">
          <ScrollReveal>
            <SectionHeader subtitle="Research" title="Research Focus" description="Fundamental advances across quantum computing and photonics." />
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: Layers, title: "Quantum Algorithms", desc: "Native photonic quantum algorithms." },
              { icon: Cpu, title: "Hardware Design", desc: "Programmable waveguides and squeezed light." },
              { icon: Database, title: "Error Mitigation", desc: "Noise modeling for fault-tolerant computation." },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.15} direction="up">
                <motion.div className="p-8 rounded-xl bg-card/50 backdrop-blur border border-border group hover:border-foreground/30 transition-all duration-300" whileHover={{ y: -5 }}>
                  <item.icon className="w-10 h-10 text-foreground mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Section>

      <ParallaxText baseVelocity={2}>SIMULATION • PROTOTYPE • PRODUCTION •</ParallaxText>

      {/* 5. ROADMAP SECTION */}
      <Section>
        <ScrollReveal>
          <SectionHeader subtitle="Roadmap" title="Development Roadmap" description="A phased approach to commercial systems." />
        </ScrollReveal>
        <div className="relative max-w-4xl mx-auto">
          <motion.div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-foreground/20" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.5 }} />
          {roadmapPhases.map((phase, index) => (
            <ScrollSection key={phase.phase} fadeIn parallaxSpeed={0.1}>
              <motion.div initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`relative flex items-center mb-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="text-foreground/60 text-sm font-medium">{phase.phase}</span>
                  <h3 className="text-lg font-semibold text-foreground mt-1">{phase.title}</h3>
                  <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-foreground/10 uppercase">{phase.status}</span>
                </div>
              </motion.div>
            </ScrollSection>
          ))}
        </div>
      </Section>

      {/* 6. CTA SECTION */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Scene3D variant="particles" className="opacity-30" />
        </div>
        <ScrollReveal>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Ready to Explore Quantum-Native AI?</h2>
            <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 px-8 group">
              <Link to="/docs">View Documentation <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </ScrollReveal>
      </Section>
    </Layout>
  );
}