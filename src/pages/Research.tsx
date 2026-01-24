import { motion } from "framer-motion";
import { FileText, ExternalLink, Calendar, Users } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";

const researchAreas = [
  {
    title: "Quantum Algorithm Design",
    description: "Development of novel quantum algorithms optimized for photonic architectures, with focus on variational methods and quantum machine learning.",
  },
  {
    title: "Photonic Circuit Theory",
    description: "Fundamental research into optical quantum computing primitives, including new gate implementations and universal gate set constructions.",
  },
  {
    title: "Error Correction & Mitigation",
    description: "Techniques for fault-tolerant quantum computation and near-term error mitigation strategies for NISQ-era photonic devices.",
  },
  {
    title: "Compilation & Optimization",
    description: "Compiler technology for mapping quantum algorithms to photonic hardware with minimal resource overhead and maximal fidelity.",
  },
];

const publications = [
  {
    title: "Layout-Aware Compilation for Photonic Quantum Circuits",
    authors: "APQNAI Research Team",
    venue: "arXiv preprint",
    year: "2024",
    type: "Preprint",
  },
  {
    title: "Continuous-Variable Quantum Neural Networks on Integrated Photonics",
    authors: "APQNAI Research Team",
    venue: "Physical Review Applied",
    year: "2024",
    type: "Journal",
  },
  {
    title: "Noise Characterization of Silicon Photonic Quantum Processors",
    authors: "APQNAI Research Team",
    venue: "Nature Photonics",
    year: "2024",
    type: "Journal",
  },
  {
    title: "Hardware-Efficient Ansätze for Photonic Quantum Machine Learning",
    authors: "APQNAI Research Team",
    venue: "Quantum Science and Technology",
    year: "2023",
    type: "Journal",
  },
  {
    title: "Scalable Photonic Quantum Computing: Architecture and Challenges",
    authors: "APQNAI Research Team",
    venue: "APQNAI Technical Report",
    year: "2023",
    type: "Whitepaper",
  },
];

const milestones = [
  {
    date: "Q4 2024",
    title: "SDK v1.0 Release",
    description: "Public release of the APQNAI SDK with full simulation capabilities.",
  },
  {
    date: "Q2 2024",
    title: "First Tape-out",
    description: "Successful fabrication of prototype photonic quantum processor.",
  },
  {
    date: "Q1 2024",
    title: "Noise Model Validation",
    description: "Experimental validation of simulation noise models against hardware.",
  },
  {
    date: "Q3 2023",
    title: "Compiler Beta",
    description: "Internal release of layout-aware compiler with GDS-II export.",
  },
  {
    date: "Q1 2023",
    title: "Simulation Framework",
    description: "Completion of high-fidelity photonic circuit simulator.",
  },
];

export default function Research() {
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
            Research
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Research &{" "}
            <span className="gradient-text">Publications</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Advancing the foundations of photonic quantum computing through rigorous research 
            and open scientific collaboration.
          </p>
        </motion.div>
      </Section>

      {/* Research Areas */}
      <Section>
        <SectionHeader
          subtitle="Focus Areas"
          title="Research Directions"
          description="Our research spans the theoretical and practical foundations of photonic quantum AI."
        />
        
        <div className="grid md:grid-cols-2 gap-6">
          {researchAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-colors"
            >
              <h3 className="text-xl font-semibold text-foreground mb-3">{area.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Publications */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Publications"
            title="Selected Publications"
            description="Peer-reviewed papers, preprints, and technical reports from the APQNAI research program."
          />
          
          <div className="space-y-4 mt-12">
            {publications.map((pub, index) => (
              <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                        {pub.type}
                      </span>
                      <span className="text-xs text-muted-foreground">{pub.year}</span>
                    </div>
                    <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                      {pub.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {pub.authors}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {pub.venue}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Milestones */}
      <Section>
        <SectionHeader
          subtitle="Progress"
          title="Research Milestones"
          description="Key achievements in our development timeline."
        />
        
        <div className="relative max-w-3xl mx-auto mt-12">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border" />
          
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex items-start mb-8 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline node */}
              <div className="absolute left-6 md:left-1/2 w-3 h-3 -ml-1.5 rounded-full bg-primary z-10" />
              
              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <div className="p-5 rounded-xl bg-card/50 border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary font-medium">{milestone.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{milestone.title}</h3>
                  <p className="text-sm text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Technical Documentation */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Resources"
            title="Technical Documentation"
            description="In-depth technical resources for researchers and developers."
          />
          
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-colors cursor-pointer group"
            >
              <FileText className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                API Reference
              </h3>
              <p className="text-sm text-muted-foreground">
                Complete API documentation for the APQNAI SDK with examples and type specifications.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-colors cursor-pointer group"
            >
              <FileText className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                Theory Primer
              </h3>
              <p className="text-sm text-muted-foreground">
                Introduction to continuous-variable quantum computing and photonic circuit fundamentals.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-colors cursor-pointer group"
            >
              <FileText className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                Tutorials
              </h3>
              <p className="text-sm text-muted-foreground">
                Step-by-step guides for common workflows from circuit design to simulation and analysis.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
