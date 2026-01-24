import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Book, Code, Settings, Lightbulb, ChevronRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";

const docSections = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: <Lightbulb className="w-5 h-5" />,
    items: [
      { title: "Installation", slug: "installation" },
      { title: "Quick Start Guide", slug: "quickstart" },
      { title: "Core Concepts", slug: "concepts" },
      { title: "Your First Circuit", slug: "first-circuit" },
    ],
  },
  {
    id: "api-reference",
    title: "API Reference",
    icon: <Code className="w-5 h-5" />,
    items: [
      { title: "Circuit Class", slug: "api-circuit" },
      { title: "Operations", slug: "api-operations" },
      { title: "Compiler", slug: "api-compiler" },
      { title: "Simulator", slug: "api-simulator" },
      { title: "Noise Models", slug: "api-noise" },
    ],
  },
  {
    id: "tutorials",
    title: "Tutorials",
    icon: <Book className="w-5 h-5" />,
    items: [
      { title: "Gaussian State Preparation", slug: "tutorial-gaussian" },
      { title: "Quantum Neural Networks", slug: "tutorial-qnn" },
      { title: "Variational Circuits", slug: "tutorial-variational" },
      { title: "Compilation Workflow", slug: "tutorial-compilation" },
    ],
  },
  {
    id: "design",
    title: "Design Philosophy",
    icon: <Settings className="w-5 h-5" />,
    items: [
      { title: "Architecture Overview", slug: "design-architecture" },
      { title: "Reproducibility", slug: "design-reproducibility" },
      { title: "Performance", slug: "design-performance" },
      { title: "Extensibility", slug: "design-extensibility" },
    ],
  },
];

const docContent: Record<string, { title: string; content: string }> = {
  installation: {
    title: "Installation",
    content: `# Installation

## Requirements

- Python 3.9 or higher
- pip package manager
- Linux, macOS, or Windows

## Install via pip

\`\`\`bash
pip install apqnai
\`\`\`

## Development Installation

For development or to access the latest features:

\`\`\`bash
git clone https://github.com/apqnai/apqnai-sdk.git
cd apqnai-sdk
pip install -e ".[dev]"
\`\`\`

## Verify Installation

\`\`\`python
import apqnai
print(apqnai.__version__)
\`\`\`

## Optional Dependencies

For GPU-accelerated simulation:

\`\`\`bash
pip install apqnai[gpu]
\`\`\`

For visualization tools:

\`\`\`bash
pip install apqnai[viz]
\`\`\`
`,
  },
  quickstart: {
    title: "Quick Start Guide",
    content: `# Quick Start Guide

This guide walks through creating and simulating your first photonic quantum circuit.

## Create a Circuit

\`\`\`python
from apqnai import Circuit, ops

# Create a 2-mode circuit with Fock space cutoff of 10
circuit = Circuit(modes=2, cutoff=10)

# Add a squeezed state on mode 0
circuit.add(ops.Squeeze(r=0.5), mode=0)

# Add a beam splitter between modes 0 and 1
circuit.add(ops.BeamSplitter(theta=0.25), modes=[0, 1])

# Add measurement
circuit.add(ops.Measure(), modes=[0, 1])
\`\`\`

## Simulate the Circuit

\`\`\`python
from apqnai import Simulator

sim = Simulator(circuit, shots=1000)
results = sim.run()

print(f"Mean photon number (mode 0): {results.mean_n[0]:.3f}")
print(f"Mean photon number (mode 1): {results.mean_n[1]:.3f}")
\`\`\`

## Visualize Results

\`\`\`python
results.plot_photon_distribution()
results.plot_wigner(mode=0)
\`\`\`

## Next Steps

- Read the [Core Concepts](concepts) guide
- Explore the [API Reference](api-circuit)
- Try the [Tutorials](tutorial-gaussian)
`,
  },
  concepts: {
    title: "Core Concepts",
    content: `# Core Concepts

## Photonic Quantum Computing

Photonic quantum computers encode quantum information in properties of light:

- **Continuous Variables (CV)**: Information encoded in field quadratures (position and momentum)
- **Discrete Variables (DV)**: Information encoded in photon number (Fock states)

APQNAI supports both paradigms with a focus on CV computing.

## Key Abstractions

### Circuits

Circuits are the primary abstraction for quantum programs. They consist of:
- A fixed number of optical **modes** (waveguides)
- A sequence of **operations** applied to those modes
- A **cutoff** dimension for Fock space simulation

### Operations

Operations transform the quantum state:
- **Gaussian**: Squeezing, displacement, beam splitters, phase shifts
- **Non-Gaussian**: Kerr, cubic phase, photon subtraction
- **Measurements**: Homodyne, heterodyne, photon counting

### States

States represent the quantum information:
- **Vacuum**: The ground state with zero photons
- **Coherent**: Classical-like states with defined amplitude
- **Squeezed**: States with reduced uncertainty in one quadrature
- **Fock**: States with definite photon number
`,
  },
};

export default function Docs() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [activeDoc, setActiveDoc] = useState("installation");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<string[]>(["getting-started"]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const currentDoc = docContent[activeDoc] || docContent.installation;

  return (
    <Layout>
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              <div className="sticky top-24">
                {/* Search */}
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search documentation..."
                    className="pl-10 bg-card border-border"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Navigation */}
                <nav className="space-y-2">
                  {docSections.map((section) => (
                    <div key={section.id}>
                      <button
                        onClick={() => toggleSection(section.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeSection === section.id
                            ? "text-primary bg-primary/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {section.icon}
                          {section.title}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform ${
                            expandedSections.includes(section.id) ? "rotate-90" : ""
                          }`}
                        />
                      </button>
                      
                      {expandedSections.includes(section.id) && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="ml-7 mt-1 space-y-1 border-l border-border pl-3"
                        >
                          {section.items.map((item) => (
                            <li key={item.slug}>
                              <button
                                onClick={() => {
                                  setActiveSection(section.id);
                                  setActiveDoc(item.slug);
                                }}
                                className={`w-full text-left px-2 py-1.5 text-sm rounded transition-colors ${
                                  activeDoc === item.slug
                                    ? "text-primary"
                                    : "text-muted-foreground hover:text-foreground"
                                }`}
                              >
                                {item.title}
                              </button>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </div>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              <motion.article
                key={activeDoc}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="prose prose-invert max-w-none"
              >
                <div className="p-8 rounded-xl bg-card/50 border border-border">
                  <h1 className="text-3xl font-bold text-foreground mb-8">{currentDoc.title}</h1>
                  
                  {/* Render markdown-like content */}
                  <div className="space-y-6 text-muted-foreground">
                    {currentDoc.content.split("\n\n").map((block, index) => {
                      if (block.startsWith("# ")) {
                        return null; // Skip h1, we render title separately
                      }
                      if (block.startsWith("## ")) {
                        return (
                          <h2 key={index} className="text-xl font-semibold text-foreground mt-8 mb-4">
                            {block.replace("## ", "")}
                          </h2>
                        );
                      }
                      if (block.startsWith("### ")) {
                        return (
                          <h3 key={index} className="text-lg font-semibold text-foreground mt-6 mb-3">
                            {block.replace("### ", "")}
                          </h3>
                        );
                      }
                      if (block.startsWith("```")) {
                        const lines = block.split("\n");
                        const language = lines[0].replace("```", "");
                        const code = lines.slice(1, -1).join("\n");
                        return (
                          <div key={index} className="code-block my-4">
                            <pre><code>{code}</code></pre>
                          </div>
                        );
                      }
                      if (block.startsWith("- ")) {
                        const items = block.split("\n").filter(line => line.startsWith("- "));
                        return (
                          <ul key={index} className="space-y-2 list-disc list-inside">
                            {items.map((item, i) => (
                              <li key={i}>{item.replace("- ", "")}</li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p key={index} className="leading-relaxed">
                          {block}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </motion.article>
            </main>
          </div>
        </div>
      </div>
    </Layout>
  );
}
