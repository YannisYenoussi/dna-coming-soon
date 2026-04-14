import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeader } from "@/components/layout/Section";
import { AnimatedGraph } from "@/components/graphics/AnimatedGraph";
import {
  ArrowRight,
  Biohazard,
  Brain,
  Check,
  Dna,
  FileText,
  FlaskConical,
  Microscope,
  Pill,
  RefreshCcw,
  Share2,
  Shield,
  Sparkles,
  ScrollText,
  Stethoscope,
  Target,
  Users,
  Zap,
} from "lucide-react";
import heroGraph from "@/assets/hero-graph.jpg";

const dataSourceStats = [
  { icon: FileText, value: "40M+", label: "Scientific Documents" },
  { icon: Target, value: "17.8K", label: "Targets" },
  { icon: FlaskConical, value: "2.9M", label: "Compounds" },
  { icon: ScrollText, value: "126.9M", label: "Patent Documents" },
  { icon: Stethoscope, value: "600K", label: "Clinical Trials" },
  { icon: Microscope, value: "8.4M+", label: "Genomic Profiles" },
];

const heroStats = [
  { value: "40M+", label: "Scientific Documents" },
  { value: "17.8K", label: "Targets" },
  { value: "2.9M", label: "Compounds" },
  { value: "600K", label: "Clinical Trials" },
];

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroGraph})` }}
      >
        <div className="absolute inset-0 hero-gradient opacity-90" />
      </div>

      {/* Animated Graph Overlay */}
      <div className="absolute inset-0 opacity-30">
        <AnimatedGraph className="w-full h-full" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-28 lg:pt-32">
        <div className="max-w-3xl">
          <Badge variant="accent" className="mb-6 text-sm px-4 py-1.5">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            AI-Powered Knowledge Graphs
          </Badge>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white leading-tight mb-6 animate-fade-in">
            Unlock{" "}
            <span className="text-accent">Precision Medicine</span>
            <br />
            Opportunities at Scale
          </h1>

          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl animate-fade-in delay-100">
            Leverage AI-driven knowledge graphs and proprietary predictive algorithms to identify high-value biomarkers, targets, and therapeutic strategies, to de-risk R&D and accelerate time-to-market..
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in delay-200">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Request a Demo
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/technology">Explore Technology</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 animate-fade-in delay-300">
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold font-display text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}

// Leitmotiv Section
function LeitmotivSection() {
  const items = [
    {
      icon: Target,
      title: "Facts",
      description:
        "Heterogeneous patient pathways reflecting individual dependent disease manifestations. Urgent need for new approaches.",
    },
    {
      icon: Brain,
      title: "Conviction",
      description:
        "Technology can enhance clinician decision making with scientific evidence. AI translates evidence into actionable recommendations.",
    },
    {
      icon: Shield,
      title: "Motivation",
      description:
        "Profound commitment to improve quality of life through successful human-machine collaboration in healthcare.",
    },
    {
      icon: Zap,
      title: "How",
      description:
        "Analytical approach with up-to-date evidence. Support precision medicine with knowledge structuration and AI/ML/NLP.",
    },
  ];

  return (
    <Section className="bg-secondary/30">
      <SectionHeader
        badge="Our Leitmotiv"
        title="Connecting the Dots"
        description="Evidence-based clinical decision support through innovative AI and knowledge graphs."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <div
            key={item.title}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-card-hover transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <item.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold font-display text-foreground mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// Solutions Preview Section
function SolutionsSection() {
  const solutions = [
    {
      icon: Share2,
      title: "Disease Mechanism Elucidation",
      description: "Uncover the biological mechanisms underlying each of the 5,000+ clinical conditions through fully traceable, evidence-based insights derived from global biomedical data.",
      color: "text-[#0F3D66]",
      bgColor: "bg-[#0F3D66]/10",
      borderColor: "border-[#0F3D66]/20",
    },
    {
      icon: Dna,
      title: "Molecular Driver Prioritization",
      description: "Identify and prioritize the most promising molecular drivers across 5,000+ clinical conditions and 30,000+ candidate biomarkers using a unique structured, multi-dimensional decision framework.",
      color: "text-[#18A779]",
      bgColor: "bg-[#18A779]/10",
      borderColor: "border-[#18A779]/20",
    },
    {
      icon: Pill,
      title: "Therapeutic Opportunities Exploration",
      description: "Explore clinical trial repositories, enriched with our probability-of-success prediction algorithms to drive portfolio optimization and deliver actionable competitive intelligence.",
      color: "text-[#1D76C7]",
      bgColor: "bg-[#1D76C7]/10",
      borderColor: "border-[#1D76C7]/20",
    },
    {
      icon: RefreshCcw,
      title: "Drug Repurposing Strategies",
      description: "Identify new therapeutic indications for 3,000+ approved drugs by leveraging integrated biological insights and clinical evidence.",
      color: "text-[#0E8B98]",
      bgColor: "bg-[#0E8B98]/10",
      borderColor: "border-[#0E8B98]/20",
    },
    {
      icon: Biohazard,
      title: "Adverse Event Mechanisms Identification",
      description: "Characterize drug-related adverse events and uncover their underlying biological mechanisms using large-scale real-world data collected worldwide.",
      color: "text-[#2ABF9B]",
      bgColor: "bg-[#2ABF9B]/10",
      borderColor: "border-[#2ABF9B]/20",
    },
  ];

  return (
    <Section>
      <SectionHeader
        badge="Solutions"
        title="Full Potential Of Knowledge Graphs"
        description="Leverage full potential of knowledge graphs to support the entire drug development journey."
      />

      <div className="grid gap-6 items-stretch md:grid-cols-2 xl:grid-cols-5">
        {solutions.map((solution) => (
          <div
            key={solution.title}
            className={`flex h-full flex-col rounded-[1.5rem] border ${solution.borderColor} bg-card p-6`}
          >
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${solution.bgColor}`}>
              <solution.icon className={`h-6 w-6 ${solution.color}`} />
            </div>
            <h3 className="mb-2 text-lg font-semibold font-display text-foreground">
              {solution.title}
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              {solution.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// Technology Preview Section
function TechnologySection() {
  const steps = [
    {
      step: "01",
      title: "Data Ingestion",
      description: "Aggregate heterogeneous scientific data from 40M+ documents, clinical trials, patent databases, and genomic repositories.",
    },
    {
      step: "02",
      title: "Knowledge Graph",
      description: "Build semantic relationships between genes, diseases, drugs, and pathways using Neo4j.",
    },
    {
      step: "03",
      title: "AI & GraphRAG",
      description: "Apply NLP and conversational AI for advanced reasoning and hypothesis generation.",
    },
    {
      step: "04",
      title: "Actionable Insights",
      description: "Deliver evidence-based recommendations for precision medicine and drug discovery.",
    },
  ];

  return (
    <Section className="hero-gradient text-white">
      <SectionHeader
        badge="Technology"
        title="Our Innovation Pipeline"
        description="From raw data to breakthrough insights through our proprietary AI platform."
        className="text-white [&_span]:bg-white/10 [&_span]:text-white [&_p]:text-white/70"
      />

      <div className="relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-primary-glow to-accent transform -translate-y-1/2" />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                <div className="text-5xl font-bold font-display text-accent/30 mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold font-display text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
              {/* Node indicator */}
              <div className="hidden lg:flex absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-accent border-4 border-sidebar items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-16">
        <Button variant="hero" size="lg" asChild>
          <Link to="/technology">
            Explore Our Technology
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}

// Data Sources Section
function DataSourcesSection() {
  return (
    <Section className="bg-muted/30">
      <SectionHeader
        badge="Data Sources"
        title="Integration of Heterogeneous Data"
        description="Comprehensive coverage of biomedical knowledge from trusted sources worldwide."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {dataSourceStats.map((source) => (
          <div
            key={source.label}
            className="bg-card border border-border rounded-xl p-5 text-center hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/5 mx-auto flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
              <source.icon className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold font-display text-foreground mb-1">
              {source.value}
            </div>
            <div className="text-xs text-muted-foreground">{source.label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// CTA Section
function CTASection() {
  return (
    <Section>
      <div className="bg-gradient-to-br from-primary via-primary to-sidebar rounded-3xl p-8 md:p-12 lg:p-16 text-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <AnimatedGraph className="w-full h-full" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
            Ready to Transform Your Research?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Discover how D&A MedLabs can accelerate your drug discovery and clinical
            decision-making with AI-powered knowledge graphs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Request a Demo
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/use-cases">View Use Cases</Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Main Page Component
export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <LeitmotivSection />
        <SolutionsSection />
        <TechnologySection />
        <DataSourcesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
