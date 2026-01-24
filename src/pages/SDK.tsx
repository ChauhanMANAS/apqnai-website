import { motion } from "framer-motion";
import { Code, GitBranch, Package, Terminal, Repeat, FileCode } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";
import { TechCard } from "@/components/ui/tech-card";

const sdkFeatures = [
  {
    icon: <Code className="w-6 h-6" />,
    title: "Circuit Definition API",
    description: "Pythonic interface for defining photonic quantum circuits with support for both discrete and continuous variable operations.",
  },
  {
    icon: <GitBranch className="w-6 h-6" />,
    title: "Compiler Pipeline",
    description: "Multi-stage compilation from high-level circuit descriptions to manufacturable GDS-II layout files.",
  },
  {
    icon: <Terminal className="w-6 h-6" />,
    title: "Simulation Engine",
    description: "High-performance simulation with noise models, supporting both state vector and sampling-based methods.",
  },
  {
    icon: <Repeat className="w-6 h-6" />,
    title: "Reproducibility",
    description: "Full version control for circuits, compilation configs, and results with deterministic execution guarantees.",
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: "Plugin Architecture",
    description: "Extensible system supporting custom gates, noise models, optimization passes, and backend targets.",
  },
  {
    icon: <FileCode className="w-6 h-6" />,
    title: "Notebook Integration",
    description: "Seamless Jupyter integration with rich visualization for circuits, results, and debug information.",
  },
];

const codeExamples = {
  circuit: `from apqnai import Circuit, ops

# Define a quantum-neural hybrid circuit
circuit = Circuit(modes=4, cutoff=10)

# Apply photonic operations
circuit.add(ops.Squeeze(r=0.5), mode=0)
circuit.add(ops.Squeeze(r=0.5), mode=1)
circuit.add(ops.BeamSplitter(theta=0.25), modes=[0, 1])
circuit.add(ops.Rotation(phi=0.1), mode=0)
circuit.add(ops.Kerr(kappa=0.05), mode=1)

# Add measurement
circuit.add(ops.Measure(), modes=[0, 1])`,

  compile: `from apqnai import Compiler, Target

# Configure compilation
compiler = Compiler(
    target=Target.SILICON_PHOTONICS,
    optimization_level=2,
    routing_strategy="minimal_crossings"
)

# Compile to layout
layout = compiler.compile(circuit)

# Export to GDS-II
layout.export_gds("circuit_layout.gds")

# Generate simulation netlist
netlist = layout.to_netlist()`,

  simulate: `from apqnai import Simulator, NoiseModel

# Configure noise model
noise = NoiseModel()
noise.add_loss(eta=0.95)  # 5% photon loss
noise.add_phase_noise(sigma=0.02)

# Initialize simulator
sim = Simulator(
    circuit=circuit,
    noise_model=noise,
    shots=10000
)

# Run simulation
results = sim.run()
print(f"Mean photon number: {results.mean_n}")
print(f"Fidelity: {results.fidelity:.4f}")`,
};

export default function SDK() {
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
            SDK & Platform
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            APQNAI{" "}
            <span className="gradient-text">Developer Platform</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A comprehensive SDK for designing, simulating, and compiling photonic quantum circuits 
            with full reproducibility and version control.
          </p>
        </motion.div>
      </Section>

      {/* SDK Overview */}
      <Section>
        <SectionHeader
          subtitle="Overview"
          title="SDK Features"
          description="Everything you need to develop quantum-native AI applications on photonic hardware."
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sdkFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <TechCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Code Examples */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Examples"
            title="Code Walkthrough"
            description="See how the APQNAI SDK enables rapid development of quantum circuits."
          />
          
          <div className="space-y-12 mt-12">
            {/* Circuit Definition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-8 items-start"
            >
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">1. Define Circuits</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Circuit API provides a Pythonic interface for constructing photonic quantum 
                  circuits. Operations include standard gates (beam splitters, phase shifters) 
                  as well as non-Gaussian operations essential for universal quantum computation.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Continuous-variable operations (Squeeze, Displacement, Rotation)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Two-mode gates (BeamSplitter, TwoModeSqueezing)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Non-Gaussian elements (Kerr, Cubic Phase)
                  </li>
                </ul>
              </div>
              <div className="code-block">
                <pre><code>{codeExamples.circuit}</code></pre>
              </div>
            </motion.div>

            {/* Compilation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-8 items-start"
            >
              <div className="lg:order-2">
                <h3 className="text-xl font-semibold text-foreground mb-4">2. Compile to Hardware</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Compiler transforms abstract circuit descriptions into physical layouts 
                  ready for fabrication. The pipeline handles gate decomposition, waveguide 
                  routing, and design rule checking.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Multiple target technologies (silicon photonics, LiNbO₃)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Configurable optimization levels
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Industry-standard GDS-II export
                  </li>
                </ul>
              </div>
              <div className="code-block lg:order-1">
                <pre><code>{codeExamples.compile}</code></pre>
              </div>
            </motion.div>

            {/* Simulation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-8 items-start"
            >
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">3. Simulate with Noise</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Simulator provides accurate predictions of hardware behavior, including 
                  realistic noise models. This enables algorithm validation before expensive 
                  hardware runs.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Configurable noise models
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    State vector and sampling modes
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Rich result analysis tools
                  </li>
                </ul>
              </div>
              <div className="code-block">
                <pre><code>{codeExamples.simulate}</code></pre>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Pipeline Visualization */}
      <Section>
        <SectionHeader
          subtitle="Pipeline"
          title="Development Workflow"
          description="From circuit design to hardware execution in a reproducible pipeline."
        />
        
        <div className="max-w-5xl mx-auto mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "Design", desc: "Circuit definition" },
              { step: "2", title: "Simulate", desc: "Validation & debug" },
              { step: "3", title: "Compile", desc: "Layout generation" },
              { step: "4", title: "Execute", desc: "Hardware or sim" },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                <div className="p-6 rounded-xl bg-card border border-border">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-border" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Reproducibility */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Reproducibility"
            title="Deterministic Research"
            description="Every experiment is fully reproducible with version-controlled artifacts."
          />
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-lg font-semibold text-foreground mb-3">Circuit Versioning</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every circuit definition is content-addressed and immutable. Changes create 
                new versions with full provenance tracking.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-lg font-semibold text-foreground mb-3">Config Management</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Compilation and simulation configurations are stored alongside results, 
                enabling exact reproduction of any experiment.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-lg font-semibold text-foreground mb-3">Result Archives</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                All outputs include complete metadata: source circuits, compiler versions, 
                noise parameters, and execution timestamps.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
