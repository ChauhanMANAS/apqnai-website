import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuantumCircuit } from "@/components/animations/QuantumCircuit";
import { NeuralNetwork } from "@/components/animations/NeuralNetwork";
import PhotonicChipSection from "@/components/technology/PhotonicChipSection";

const technologies = [
  {
    id: "photonic",
    title: "Photonic Quantum Circuits",
    description: "Native photonic hardware integration with programmable waveguide architectures.",
    content: {
      overview: "Photonic quantum circuits form the hardware foundation of APQNAI systems. Unlike electronic or superconducting approaches, photonic circuits encode quantum information in the properties of light—specifically, in the amplitude and phase of electromagnetic fields propagating through integrated waveguides.",
      features: [
        "Programmable Mach-Zehnder interferometer arrays",
        "Squeezed light sources for continuous-variable encoding",
        "Integrated single-photon detectors with high timing resolution",
        "Thermo-optic and electro-optic phase modulators",
        "Low-loss silicon nitride waveguide platforms",
      ],
      details: "Our photonic circuit designs leverage silicon photonics fabrication processes developed for telecommunications, enabling high-volume manufacturing and integration with classical electronics. The circuits support both discrete-variable (single-photon) and continuous-variable (squeezed state) encoding schemes, providing flexibility for different algorithmic requirements.",
    },
  },
  {
    id: "hybrid",
    title: "Quantum-Neural Hybrids",
    description: "Unified frameworks combining quantum circuits with neural network architectures.",
    content: {
      overview: "Quantum-neural hybrid models combine the representational power of quantum circuits with the learning capabilities of classical neural networks. This hybrid approach allows us to leverage the strengths of both paradigms while mitigating their individual weaknesses.",
      features: [
        "Variational quantum circuits with trainable parameters",
        "Classical neural network layers for pre/post-processing",
        "Gradient-based optimization using parameter-shift rules",
        "Barren plateau mitigation strategies",
        "Hardware-efficient ansatz design",
      ],
      details: "Our hybrid architectures feature quantum circuits embedded within larger neural network pipelines. Classical layers handle tasks like feature extraction and output interpretation, while quantum layers provide computational primitives that are difficult to replicate classically—including certain sampling tasks and high-dimensional interference patterns.",
    },
  },
  {
    id: "compilation",
    title: "Layout-Aware Compilation",
    description: "CAD-to-GDS compilation with physical constraint optimization.",
    content: {
      overview: "Layout-aware compilation bridges the gap between abstract quantum algorithms and physical photonic hardware. Our compiler takes high-level circuit descriptions and produces manufacturable chip layouts, accounting for waveguide routing constraints, component placement, and fabrication design rules.",
      features: [
        "High-level quantum circuit DSL",
        "Automatic gate decomposition to native primitives",
        "Waveguide routing with crossing minimization",
        "Placement optimization for thermal management",
        "GDS-II export for foundry tapeout",
      ],
      details: "The compilation pipeline begins with a technology-agnostic circuit specification and progressively lowers it through abstraction layers—from logical gates to native photonic operations to physical component placements. Each stage applies optimizations specific to its level, culminating in foundry-ready layout files.",
    },
  },
  {
    id: "noise",
    title: "Noise Modeling & Error Mitigation",
    description: "Comprehensive noise characterization and mitigation strategies.",
    content: {
      overview: "Real quantum hardware operates in the presence of noise that degrades computational results. APQNAI develops detailed noise models for photonic systems and error mitigation techniques that extract useful signals from noisy measurements without requiring full fault-tolerant error correction.",
      features: [
        "Photon loss and detector inefficiency models",
        "Phase noise and interferometric instability characterization",
        "Zero-noise extrapolation techniques",
        "Probabilistic error cancellation",
        "Measurement error mitigation",
      ],
      details: "Our noise models capture the dominant error sources in photonic quantum processors: optical losses, detector dark counts, phase drift, and mode mismatch. These models inform both hardware design (to minimize noise) and software techniques (to mitigate residual noise). Error mitigation methods allow us to achieve more accurate results than raw hardware would permit.",
    },
  },
  {
    id: "codesign",
    title: "Hardware-Software Co-Design",
    description: "Tight integration between algorithms and hardware implementation.",
    content: {
      overview: "Hardware-software co-design is the methodological cornerstone of APQNAI. Rather than developing algorithms and hardware in isolation, we iterate between both domains—using algorithmic requirements to inform hardware design and hardware capabilities to guide algorithm development.",
      features: [
        "Algorithm-hardware feedback loops",
        "Resource-constrained algorithm design",
        "Custom operation libraries for specific applications",
        "Performance modeling and bottleneck analysis",
        "Application-specific processor architectures",
      ],
      details: "Co-design enables optimizations impossible with traditional separation of concerns. For example, knowing that a specific gate sequence will be executed frequently allows hardware designers to implement it as a native primitive, improving speed and reducing error. Conversely, hardware limitations inform algorithm designers to avoid operations that would be costly to implement physically.",
    },
  },
];

export default function Technology() {
  const [activeTab, setActiveTab] = useState("photonic");

  return (
    <Layout>
      {/* Hero Section */}
      <Section className="pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
            Technology
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            The APQNAI{" "}
            <span className="gradient-text">Technology Stack</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A vertically integrated platform spanning photonic hardware, quantum circuits, 
            compilation tools, and AI algorithms.
          </p>
        </motion.div>
      </Section>

      {/* Architecture Overview */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Architecture"
            title="System Architecture Overview"
            description="APQNAI systems integrate five core technology layers, each optimized for the requirements of quantum-native AI."
          />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mt-16">
            <div className="relative h-80 rounded-xl overflow-hidden border border-border bg-card/50 p-4">
              <QuantumCircuit />
            </div>
            
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                The APQNAI architecture consists of five tightly integrated layers: photonic 
                quantum circuits at the hardware foundation, quantum-neural hybrid algorithms 
                for computation, layout-aware compilation for hardware translation, noise 
                modeling for accuracy, and hardware-software co-design methodology for 
                system-level optimization.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Each layer is designed with awareness of the others, enabling optimizations 
                that would be impossible in a more modular architecture. This vertical 
                integration is key to achieving practical quantum advantage.
              </p>
            </div>
          </div>
        </div>
      </Section>


        {/* Full-screen Photonic Chip Explainer */}
        {/* Photonic Chip Fullscreen Section */}
        <div className="relative z-0">
          <PhotonicChipSection />
        </div>


      {/* Technology Deep Dives */}
      <Section>
        <SectionHeader
          subtitle="Deep Dive"
          title="Technology Components"
          description="Explore the details of each technology layer."
        />
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-12">
          <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto p-0 mb-12">
            {technologies.map((tech) => (
              <TabsTrigger
                key={tech.id}
                value={tech.id}
                className="px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg border border-border data-[state=active]:border-primary transition-all"
              >
                {tech.title}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {technologies.map((tech) => (
            <TabsContent key={tech.id} value={tech.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid lg:grid-cols-2 gap-12"
              >
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-foreground">{tech.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {tech.content.overview}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {tech.content.details}
                  </p>
                </div>
                
                <div className="p-8 rounded-xl bg-card/50 border border-border">
                  <h4 className="text-lg font-semibold text-foreground mb-6">Key Features</h4>
                  <ul className="space-y-4">
                    {tech.content.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 mt-2 rounded-full bg-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      {/* Integration Diagram */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Integration"
            title="Full-Stack Integration"
            description="How the technology layers work together to enable quantum-native AI."
          />
          
          <div className="max-w-4xl mx-auto mt-12">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
              {["Applications", "Algorithms", "Compilation", "Noise Mitigation", "Photonic HW"].map((layer, index) => (
                <motion.div
                  key={layer}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="p-4 rounded-lg bg-card border border-border text-center">
                    <span className="text-sm font-medium text-foreground">{layer}</span>
                  </div>
                  {index < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-px bg-primary" />
                  )}
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 p-6 rounded-xl bg-card/50 border border-border">
              <p className="text-muted-foreground text-sm leading-relaxed text-center">
                Data and control flow bidirectionally between layers, with each layer 
                providing feedback to optimize the layers above and below it. This 
                creates a closed-loop optimization system that continuously improves 
                overall system performance.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
