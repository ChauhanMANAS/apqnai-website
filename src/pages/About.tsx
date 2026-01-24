import { motion } from "framer-motion";
import { Target, Lightbulb, Microscope, Users } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";

const values = [
  {
    icon: <Microscope className="w-6 h-6" />,
    title: "Research Rigor",
    description: "Every design decision is grounded in peer-reviewed research and validated through comprehensive simulation and experimentation.",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Engineering First",
    description: "We prioritize practical implementation over theoretical elegance, ensuring our systems can transition from simulation to silicon.",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Open Science",
    description: "We publish our findings, share our methodologies, and actively contribute to the broader quantum computing research community.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Collaborative Innovation",
    description: "We partner with leading academic institutions and industry labs to accelerate the development of quantum AI systems.",
  },
];

export default function About() {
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
            About APQNAI
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Building the Foundation for{" "}
            <span className="gradient-text">Quantum-Native AI</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            APQNAI is a long-term research initiative dedicated to developing commercial-grade 
            quantum AI operating systems through photonic hardware-software co-design.
          </p>
        </motion.div>
      </Section>

      {/* Mission */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeader
              subtitle="Mission"
              title="Our Mission"
              align="left"
            />
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                The promise of quantum computing lies not in marginal improvements to existing 
                algorithms, but in fundamentally new computational paradigms. At APQNAI, we 
                believe the path to practical quantum advantage runs through photonic systems—and 
                specifically, through the tight integration of quantum hardware and AI algorithms.
              </p>
              <p>
                Our mission is to develop the foundational infrastructure for quantum-native AI: 
                systems designed from first principles to exploit quantum mechanical phenomena 
                for computational tasks where classical computers fundamentally fall short.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-3xl" />
            <div className="relative p-8 rounded-2xl border border-border bg-card/50 backdrop-blur">
              <h3 className="text-xl font-semibold text-foreground mb-6">Key Focus Areas</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Photonic integrated circuit design and fabrication</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Quantum-neural hybrid algorithm development</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Layout-aware compilation and optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Noise characterization and error mitigation</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">SDK and tooling for reproducible research</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Vision */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Vision"
            title="Why Photonic Quantum Systems?"
            description="Photonics offers unique advantages for quantum computation that align with the requirements of AI workloads."
          />
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="p-8 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-xl font-semibold text-foreground mb-4">Room Temperature Operation</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Unlike superconducting or trapped-ion systems, photonic quantum processors 
                can operate at room temperature, dramatically reducing infrastructure requirements 
                and enabling practical deployment at scale.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-xl font-semibold text-foreground mb-4">Natural Continuous Variables</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Photonic systems naturally encode information in continuous variables (field 
                quadratures), making them ideal for machine learning tasks that inherently 
                involve continuous optimization.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="p-8 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-xl font-semibold text-foreground mb-4">Fabrication Maturity</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Integrated photonics leverages decades of silicon photonics development for 
                telecommunications, providing a clear path to manufacturable, scalable quantum 
                processors.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Long-term Goals */}
      <Section>
        <SectionHeader
          subtitle="Goals"
          title="Long-Term Objectives"
          description="A decade-long roadmap toward commercial quantum AI systems."
        />
        
        <div className="max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex gap-6 p-6 rounded-xl bg-card/50 border border-border"
          >
            <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Quantum AI Operating System</h3>
              <p className="text-muted-foreground leading-relaxed">
                Develop a complete software stack for quantum-native AI, from low-level hardware 
                control to high-level programming abstractions, enabling researchers and engineers 
                to build quantum AI applications without deep quantum mechanics expertise.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex gap-6 p-6 rounded-xl bg-card/50 border border-border"
          >
            <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Hardware-Software Co-Design</h3>
              <p className="text-muted-foreground leading-relaxed">
                Create a unified design methodology where algorithms inform hardware architecture 
                and vice versa, breaking the traditional separation between chip design and 
                software development to achieve system-level optimization.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex gap-6 p-6 rounded-xl bg-card/50 border border-border"
          >
            <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Commercial-Grade Systems</h3>
              <p className="text-muted-foreground leading-relaxed">
                Transition from research prototypes to production-ready quantum AI accelerators 
                that can be deployed in data centers alongside classical infrastructure, providing 
                genuine computational advantage for targeted applications.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Values */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
        <div className="relative z-10">
          <SectionHeader
            subtitle="Values"
            title="Research Philosophy"
            description="The principles guiding our approach to quantum AI development."
          />
          
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-5 p-6 rounded-xl bg-card/50 border border-border"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </Layout>
  );
}
