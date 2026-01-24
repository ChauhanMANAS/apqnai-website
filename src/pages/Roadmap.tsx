import { motion } from "framer-motion";
import { Check, Clock, Circle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";

const roadmapPhases = [
  {
    phase: "Phase 1",
    title: "Simulation Framework",
    status: "completed",
    timeframe: "2023",
    description: "Development of high-fidelity photonic circuit simulation capabilities with comprehensive noise modeling.",
    milestones: [
      { title: "Core simulation engine", status: "completed" },
      { title: "Continuous-variable state representation", status: "completed" },
      { title: "Noise model framework", status: "completed" },
      { title: "Performance benchmarking suite", status: "completed" },
    ],
  },
  {
    phase: "Phase 2",
    title: "Prototyping & Validation",
    status: "active",
    timeframe: "2024",
    description: "Hardware prototyping and experimental validation of simulation predictions against physical devices.",
    milestones: [
      { title: "First chip tape-out", status: "completed" },
      { title: "Characterization framework", status: "completed" },
      { title: "Noise model validation", status: "active" },
      { title: "Algorithm demonstrations", status: "upcoming" },
    ],
  },
  {
    phase: "Phase 3",
    title: "Tape-out Readiness",
    status: "upcoming",
    timeframe: "2025",
    description: "Production-ready compilation pipeline and design rule compliance for commercial foundry fabrication.",
    milestones: [
      { title: "Foundry PDK integration", status: "upcoming" },
      { title: "DRC/LVS compliance", status: "upcoming" },
      { title: "Yield optimization", status: "upcoming" },
      { title: "Multi-project wafer runs", status: "upcoming" },
    ],
  },
  {
    phase: "Phase 4",
    title: "SDK Stabilization",
    status: "upcoming",
    timeframe: "2025-2026",
    description: "Stable public release of development tools with comprehensive documentation and support.",
    milestones: [
      { title: "API stabilization", status: "upcoming" },
      { title: "Documentation completion", status: "upcoming" },
      { title: "Tutorial library", status: "upcoming" },
      { title: "Community support infrastructure", status: "upcoming" },
    ],
  },
  {
    phase: "Phase 5",
    title: "Commercialization Readiness",
    status: "upcoming",
    timeframe: "2026+",
    description: "Production deployment capabilities and enterprise-grade reliability for commercial applications.",
    milestones: [
      { title: "Cloud deployment platform", status: "upcoming" },
      { title: "Enterprise security features", status: "upcoming" },
      { title: "SLA-backed services", status: "upcoming" },
      { title: "Application partnerships", status: "upcoming" },
    ],
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <Check className="w-4 h-4" />;
    case "active":
      return <Clock className="w-4 h-4" />;
    default:
      return <Circle className="w-4 h-4" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-primary text-primary-foreground";
    case "active":
      return "bg-accent text-accent-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export default function Roadmap() {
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
            Roadmap
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Development{" "}
            <span className="gradient-text">Roadmap</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A phased approach from simulation framework to commercial-grade quantum AI systems, 
            grounded in engineering milestones rather than speculative timelines.
          </p>
        </motion.div>
      </Section>

      {/* Timeline Overview */}
      <Section>
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {roadmapPhases.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border ${
                phase.status === "completed"
                  ? "border-primary bg-primary/10 text-primary"
                  : phase.status === "active"
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              {getStatusIcon(phase.status)}
              <span className="text-sm font-medium">{phase.title}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Detailed Phases */}
      <Section className="pt-0">
        <div className="space-y-16">
          {roadmapPhases.map((phase, phaseIndex) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Phase Header */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${getStatusColor(phase.status)}`}>
                  {getStatusIcon(phase.status)}
                  <span className="font-medium">{phase.phase}</span>
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">{phase.title}</h2>
                  <p className="text-muted-foreground">{phase.timeframe}</p>
                </div>
              </div>

              {/* Phase Content */}
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {phase.description}
                  </p>
                  
                  {phase.status === "active" && (
                    <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
                      <p className="text-sm text-accent">
                        <strong>Currently Active:</strong> This phase is in progress with active development and testing.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6 rounded-xl bg-card/50 border border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Milestones</h3>
                  <ul className="space-y-3">
                    {phase.milestones.map((milestone, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                          milestone.status === "completed"
                            ? "bg-primary/20 text-primary"
                            : milestone.status === "active"
                            ? "bg-accent/20 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {getStatusIcon(milestone.status)}
                        </div>
                        <span className={`text-sm ${
                          milestone.status === "completed" ? "text-foreground" : "text-muted-foreground"
                        }`}>
                          {milestone.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Connector Line */}
              {phaseIndex < roadmapPhases.length - 1 && (
                <div className="hidden lg:block absolute left-8 bottom-0 transform translate-y-full h-16 w-px bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Disclaimer */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">A Note on Timelines</h2>
          <p className="text-muted-foreground leading-relaxed">
            This roadmap represents our current technical planning based on demonstrated capabilities 
            and ongoing research progress. Unlike marketing roadmaps common in the quantum computing 
            industry, these milestones are engineering-focused and subject to revision as we learn 
            from hardware experiments. We prioritize accuracy over optimism.
          </p>
        </div>
      </Section>
    </Layout>
  );
}
