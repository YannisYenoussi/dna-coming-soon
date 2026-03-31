import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeader } from "@/components/layout/Section";
import { AnimatedGraph } from "@/components/graphics/AnimatedGraph";
import {
  Database,
  Brain,
  Zap,
  Target,
  ArrowRight,
  Check,
  Layers,
  GitBranch,
  MessageSquare,
  Search,
  FileText,
  Globe,
} from "lucide-react";

const technologies = [
  {
    icon: Database,
    title: "Knowledge Graph Building",
    description:
      "Curate and aggregate heterogeneous scientific data into a unified semantic network using Neo4j graph database technology.",
    features: [
      "Multi-source data integration",
      "Semantic entity resolution",
      "Automated relationship extraction",
      "Continuous knowledge updates",
    ],
  },
  {
    icon: Layers,
    title: "Taxonomy Construction",
    description:
      "Attach precise meaning to each concept in our domain vocabulary through sophisticated ontology engineering and NLP.",
    features: [
      "Domain-specific ontologies",
      "Hierarchical concept mapping",
      "Cross-domain linking",
      "Terminology standardization",
    ],
  },
  {
    icon: GitBranch,
    title: "Link Prediction",
    description:
      "Predict novel relationships between entities using graph neural networks and advanced machine learning algorithms.",
    features: [
      "Drug-target predictions",
      "Disease-gene associations",
      "Pathway interactions",
      "Confidence scoring",
    ],
  },
  {
    icon: MessageSquare,
    title: "GraphRAG & Conversational AI",
    description:
      "Combine retrieval-augmented generation with graph context for natural language querying and hypothesis generation.",
    features: [
      "Natural language queries",
      "Context-aware responses",
      "Evidence traceability",
      "Iterative exploration",
    ],
  },
];

const pipeline = [
  {
    step: "01",
    title: "Data Ingestion",
    description: "Automated collection from scientific databases, publications, clinical trials, and proprietary sources.",
    icon: Globe,
  },
  {
    step: "02",
    title: "Entity Extraction",
    description: "NLP-powered recognition of genes, diseases, drugs, proteins, and their mentions across documents.",
    icon: Search,
  },
  {
    step: "03",
    title: "Relationship Mapping",
    description: "Machine learning models identify and classify semantic relationships between extracted entities.",
    icon: GitBranch,
  },
  {
    step: "04",
    title: "Graph Construction",
    description: "Build and maintain the knowledge graph with Neo4j, enabling complex traversals and pattern matching.",
    icon: Database,
  },
  {
    step: "05",
    title: "AI Reasoning",
    description: "Apply GraphRAG and neural networks for inference, prediction, and natural language interaction.",
    icon: Brain,
  },
  {
    step: "06",
    title: "Insight Delivery",
    description: "Present actionable insights through intuitive dashboards, APIs, and interactive graph exploration.",
    icon: Target,
  },
];

const dataCategories = [
  { name: "PubMed & Scientific Literature", count: "36M+ documents" },
  { name: "Gene & Protein Databases", count: "48M+ genes" },
  { name: "Drug & Compound Libraries", count: "500K+ drugs" },
  { name: "Clinical Trial Registries", count: "471K+ trials" },
  { name: "Patent Databases", count: "180M+ patents" },
  { name: "Genomic & Expression Data", count: "6.7M+ samples" },
];

export default function Technology() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-[5.5rem] lg:pt-24">
        {/* Hero */}
        <Section className="hero-gradient text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <AnimatedGraph className="w-full h-full" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <Badge variant="accent" className="mb-6">
              <Brain className="w-3.5 h-3.5 mr-1.5" />
              Proprietary Technology
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              AI-Powered Knowledge Graphs for Biomedical Discovery
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Our proprietary platform combines Neo4j graph databases, advanced NLP,
              and GraphRAG to unlock hidden insights in biomedical data.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Request Technical Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </Section>

        {/* Core Technologies */}
        <Section>
          <SectionHeader
            badge="Core Technologies"
            title="Our Technology Stack"
            description="Four pillars of innovation powering evidence-based discovery."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {technologies.map((tech, index) => (
              <div
                key={tech.title}
                className="bg-card border border-border rounded-2xl p-8 hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <tech.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-3">
                  {tech.title}
                </h3>
                <p className="text-muted-foreground mb-6">{tech.description}</p>
                <ul className="space-y-2">
                  {tech.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-accent" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Pipeline */}
        <Section className="bg-muted/30">
          <SectionHeader
            badge="The Pipeline"
            title="From Raw Data to Insights"
            description="Our end-to-end pipeline transforms heterogeneous data into actionable knowledge."
          />

          <div className="relative">
            {/* Desktop Timeline */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-6 gap-4">
                {pipeline.map((step, index) => (
                  <div key={step.step} className="relative">
                    {index < pipeline.length - 1 && (
                      <div className="absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary to-accent z-0" />
                    )}
                    <div className="relative bg-card border border-border rounded-xl p-5 text-center hover:shadow-card-hover transition-all z-10">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold font-display">
                        {step.step}
                      </div>
                      <step.icon className="w-6 h-6 text-primary mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground mb-2 text-sm">
                        {step.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Timeline */}
            <div className="lg:hidden space-y-4">
              {pipeline.map((step, index) => (
                <div
                  key={step.step}
                  className="flex gap-4 bg-card border border-border rounded-xl p-5"
                >
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold font-display">
                      {step.step}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Data Sources */}
        <Section>
          <SectionHeader
            badge="Data Sources"
            title="Comprehensive Data Coverage"
            description="Integrated access to the world's biomedical knowledge."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dataCategories.map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">{category.name}</span>
                </div>
                <Badge variant="secondary">{category.count}</Badge>
              </div>
            ))}
          </div>
        </Section>

        {/* Graph Visualization Preview */}
        <Section className="hero-gradient text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="accent" className="mb-4">
                Interactive Exploration
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                Explore Connections Visually
              </h2>
              <p className="text-white/80 mb-8">
                Our interactive graph explorer lets you navigate millions of relationships
                between genes, diseases, drugs, and more. Discover hidden patterns and
                generate novel hypotheses through intuitive visual exploration.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Interactive node and edge exploration",
                  "Customizable filters and layouts",
                  "Real-time query visualization",
                  "Export and sharing capabilities",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Request a Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden border border-white/10">
              <AnimatedGraph className="w-full h-full" />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
