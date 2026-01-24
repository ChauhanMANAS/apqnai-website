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
      
      {/* Hero Section with 3D Background */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* 3D Background */}
        <Scene3D variant="combined" className="opacity-40" />
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background pointer-events-none" />

        {/* Hero Content */}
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
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-8"
            >
              Engineering{" "}
              <span className="relative">
                <span className="gradient-text">Quantum-Native</span>
                <motion.span 
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-foreground/20 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>{" "}
              Intelligence on Photonic Hardware
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
            >
              A research-driven initiative building foundational quantum AI systems 
              through rigorous hardware-software co-design on photonic architectures.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 px-8 group">
                <Link to="/technology">
                  Explore the Architecture
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-foreground/30 hover:bg-foreground/10 px-8">
                <Link to="/docs">View Documentation</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1 h-2 bg-foreground/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Parallax Text Divider */}
      <ParallaxText baseVelocity={3}>QUANTUM • PHOTONIC • NEURAL • AI •</ParallaxText>

      {/* What is APQNAI - Scroll Story Section */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Scene3D variant="neurons" className="opacity-20" />
        </div>
        
        <div className="relative z-10">
          <ScrollReveal>
            <SectionHeader
              subtitle="About"
              title="What is APQNAI?"
              description="APQNAI represents a long-term research initiative focused on developing commercial-grade quantum AI operating systems through photonic hardware integration."
            />
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
            <ScrollReveal direction="left" delay={0.2}>
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Unlike conventional approaches that retrofit quantum algorithms onto existing hardware, 
                  APQNAI takes a fundamentally different path: designing quantum-native AI systems from 
                  first principles with photonic circuits at their core.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our research spans the full stack—from novel photonic circuit designs and quantum-neural 
                  hybrid architectures to layout-aware compilation and comprehensive noise modeling.
                </p>
                <Link 
                  to="/about" 
                  className="inline-flex items-center text-foreground hover:text-foreground/80 transition-colors font-medium group"
                >
                  Learn more about our mission
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={0.4}>
              <div className="relative h-80 rounded-xl overflow-hidden border border-border bg-card/30 backdrop-blur">
                <Scene3D variant="neurons" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Section>

      {/* Parallax Text Divider */}
      <ParallaxText baseVelocity={-2}>HARDWARE • SOFTWARE • INTEGRATION •</ParallaxText>

      {/* Core Technology Stack with staggered scroll reveals */}
      <Section>
        <ScrollReveal>
          <SectionHeader
            subtitle="Technology"
            title="Core Technology Stack"
            description="A vertically integrated platform spanning photonic hardware, quantum circuits, and AI algorithms."
          />
        </ScrollReveal>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => (
            <ScrollReveal key={tech.title} delay={index * 0.1} direction="up">
              <TechCard
                icon={tech.icon}
                title={tech.title}
                description={tech.description}
              />
            </ScrollReveal>
          ))}
        </div>
        
        <ScrollReveal delay={0.5}>
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-foreground/30 text-foreground hover:bg-foreground/10">
              <Link to="/technology">
                Explore Full Technology Stack
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </Section>

      {/* Research Focus with 3D background */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Scene3D variant="flux" className="opacity-20" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/5 via-transparent to-foreground/5 pointer-events-none" />
        
        <div className="relative z-10">
          <ScrollReveal>
            <SectionHeader
              subtitle="Research"
              title="Research Focus"
              description="Fundamental advances across quantum computing, photonics, and machine learning."
            />
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: Layers, title: "Quantum Algorithms", desc: "Development of photonic-native quantum algorithms optimized for continuous-variable and hybrid systems." },
              { icon: Cpu, title: "Hardware Design", desc: "Photonic integrated circuit design with programmable waveguides and squeezed light sources." },
              { icon: Database, title: "Error Mitigation", desc: "Comprehensive noise modeling and error mitigation for fault-tolerant quantum computation." },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.15} direction="up">
                <motion.div 
                  className="p-8 rounded-xl bg-card/50 backdrop-blur border border-border group hover:border-foreground/30 transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <item.icon className="w-10 h-10 text-foreground mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Parallax Text Divider */}
      <ParallaxText baseVelocity={2}>SIMULATION • PROTOTYPE • PRODUCTION •</ParallaxText>

      {/* Development Roadmap with scroll animations */}
      <Section>
        <ScrollReveal>
          <SectionHeader
            subtitle="Roadmap"
            title="Development Roadmap"
            description="A phased approach from simulation to commercial-grade systems."
          />
        </ScrollReveal>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-foreground/20"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          />
          
          {roadmapPhases.map((phase, index) => (
            <ScrollSection key={phase.phase} fadeIn parallaxSpeed={0.1}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Node */}
                <motion.div 
                  className="absolute left-8 md:left-1/2 w-4 h-4 -ml-2 rounded-full border-2 border-foreground bg-background z-10"
                  whileInView={{ scale: [0, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  {phase.status === "active" && (
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-foreground"
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  {phase.status === "completed" && (
                    <div className="absolute inset-0 rounded-full bg-foreground" />
                  )}
                </motion.div>
                
                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="text-foreground/60 text-sm font-medium">{phase.phase}</span>
                  <h3 className="text-lg font-semibold text-foreground mt-1">{phase.title}</h3>
                  <span className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                    phase.status === "completed" 
                      ? "bg-foreground/20 text-foreground" 
                      : phase.status === "active" 
                      ? "bg-foreground/10 text-foreground/80" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {phase.status === "completed" ? "Completed" : phase.status === "active" ? "In Progress" : "Upcoming"}
                  </span>
                </div>
              </motion.div>
            </ScrollSection>
          ))}
        </div>
        
        <ScrollReveal delay={0.5}>
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-foreground/30 text-foreground hover:bg-foreground/10">
              <Link to="/roadmap">
                View Full Roadmap
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </Section>

      {/* CTA Section with 3D background */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Scene3D variant="particles" className="opacity-30" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/5 via-transparent to-transparent pointer-events-none" />
        
        <ScrollReveal>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              whileInView={{ scale: [0.95, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Ready to Explore Quantum-Native AI?
            </motion.h2>
            <p className="text-muted-foreground text-lg mb-10">
              Access our SDK, review the documentation, or connect with our research team 
              for collaboration opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 px-8 group">
                <Link to="/docs">
                  View Documentation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-foreground/30 hover:bg-foreground/10 px-8">
                <Link to="/contact">Contact Research Team</Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Section>
    </Layout>
  );
}
