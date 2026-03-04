import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeader } from "@/components/layout/Section";
import {
  FlaskConical,
  Stethoscope,
  Sparkles,
  Leaf,
  Building2,
  ArrowRight,
  Check,
  TrendingUp,
  Clock,
  Target,
} from "lucide-react";

const solutions = [
  {
    id: "pharma",
    icon: FlaskConical,
    title: "Pharma & Biotech",
    subtitle: "Accelerate Drug Discovery",
    color: "bg-node-drug",
    lightColor: "bg-node-drug/10",
    textColor: "text-node-drug",
    problem:
      "Drug development is costly (>$2.6B per drug) with high failure rates. Identifying viable drug-target relationships requires sifting through massive datasets.",
    solution:
      "Our knowledge graphs connect molecular pathways, genes, diseases, and existing drugs to identify repurposing opportunities and novel therapeutic targets.",
    benefits: [
      "Reduce drug discovery timelines by 40%",
      "Identify hidden drug-disease relationships",
      "Prioritize high-confidence targets",
      "Access 36M+ scientific documents instantly",
    ],
    metrics: [
      { value: "40%", label: "Faster Discovery" },
      { value: "3x", label: "More Candidates" },
      { value: "60%", label: "Cost Reduction" },
    ],
  },
  {
    id: "hospitals",
    icon: Stethoscope,
    title: "Hospitals & Clinics",
    subtitle: "Precision Diagnostics",
    color: "bg-node-disease",
    lightColor: "bg-node-disease/10",
    textColor: "text-node-disease",
    problem:
      "Complex diseases with heterogeneous patient presentations make accurate diagnosis challenging. Clinicians need evidence-based decision support.",
    solution:
      "AI-powered clinical decision support that maps patient biomarkers to disease mechanisms, providing personalized diagnostic pathways and treatment recommendations.",
    benefits: [
      "Evidence-based diagnostic suggestions",
      "Personalized treatment pathways",
      "Real-time biomarker interpretation",
      "Integration with EHR systems",
    ],
    metrics: [
      { value: "25%", label: "Diagnostic Accuracy" },
      { value: "50%", label: "Time Saved" },
      { value: "15%", label: "Better Outcomes" },
    ],
  },
  {
    id: "cosmetics",
    icon: Sparkles,
    title: "Cosmetics",
    subtitle: "Bioactive Compound Discovery",
    color: "bg-node-pathway",
    lightColor: "bg-node-pathway/10",
    textColor: "text-node-pathway",
    problem:
      "Identifying safe and effective bioactive ingredients requires understanding complex biological mechanisms and regulatory compliance.",
    solution:
      "Map ingredient-to-efficacy pathways using our knowledge graphs. Discover novel actives, predict safety profiles, and substantiate marketing claims with scientific evidence.",
    benefits: [
      "Discover novel bioactive compounds",
      "Substantiate efficacy claims",
      "Predict safety and allergenicity",
      "Accelerate formulation development",
    ],
    metrics: [
      { value: "5x", label: "Faster R&D" },
      { value: "200+", label: "New Actives Found" },
      { value: "90%", label: "Claim Substantiation" },
    ],
  },
  {
    id: "agro",
    icon: Leaf,
    title: "Agro & Food",
    subtitle: "Nutraceutical Innovation",
    color: "bg-node-publication",
    lightColor: "bg-node-publication/10",
    textColor: "text-node-publication",
    problem:
      "Developing functional foods and nutraceuticals requires understanding nutrient-gene-health interactions and meeting regulatory requirements.",
    solution:
      "Connect food compounds to biological pathways and health outcomes. Identify novel functional ingredients and support health claims with mechanistic evidence.",
    benefits: [
      "Discover functional food ingredients",
      "Map nutrient-health relationships",
      "Support regulatory submissions",
      "Optimize bioavailability",
    ],
    metrics: [
      { value: "30%", label: "Faster Development" },
      { value: "85%", label: "Claim Success Rate" },
      { value: "4x", label: "Innovation Pipeline" },
    ],
  },
  {
    id: "research",
    icon: Building2,
    title: "Research Institutions",
    subtitle: "Academic Excellence",
    color: "bg-node-protein",
    lightColor: "bg-node-protein/10",
    textColor: "text-node-protein",
    problem:
      "Researchers struggle to keep pace with exponentially growing scientific literature and identify novel research directions.",
    solution:
      "Provide comprehensive literature analysis and hypothesis generation tools. Connect researchers with relevant collaborators and funding opportunities.",
    benefits: [
      "Automated literature synthesis",
      "Novel hypothesis generation",
      "Collaboration network mapping",
      "Grant proposal support",
    ],
    metrics: [
      { value: "70%", label: "Literature Coverage" },
      { value: "10x", label: "Faster Review" },
      { value: "2x", label: "Citation Impact" },
    ],
  },
];

function SolutionCard({ solution, index }: { solution: typeof solutions[0]; index: number }) {
  return (
    <div
      id={solution.id}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-card-hover transition-all duration-300 scroll-mt-24"
    >
      {/* Header */}
      <div className={`${solution.color} p-6 text-white`}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
            <solution.icon className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-2xl font-bold font-display">{solution.title}</h3>
            <p className="text-white/80">{solution.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Problem */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-destructive" />
            <span className="text-sm font-semibold text-destructive">The Challenge</span>
          </div>
          <p className="text-muted-foreground">{solution.problem}</p>
        </div>

        {/* Solution */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-sm font-semibold text-success">Our Solution</span>
          </div>
          <p className="text-muted-foreground">{solution.solution}</p>
        </div>

        {/* Benefits */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Check className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">Key Benefits</span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {solution.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className={`w-4 h-4 ${solution.textColor} shrink-0 mt-0.5`} />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Metrics */}
        <div className={`${solution.lightColor} rounded-xl p-4`}>
          <div className="grid grid-cols-3 gap-4 text-center">
            {solution.metrics.map((metric) => (
              <div key={metric.label}>
                <div className={`text-2xl font-bold font-display ${solution.textColor}`}>
                  {metric.value}
                </div>
                <div className="text-xs text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Button className="w-full" variant="default" asChild>
          <Link to="/contact">
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default function Solutions() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <Section className="hero-gradient text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Solutions for Every Life Science Sector
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Tailored knowledge graph solutions that transform how you discover,
              diagnose, and develop life-changing products.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {solutions.map((solution) => (
                <a
                  key={solution.id}
                  href={`#${solution.id}`}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors"
                >
                  {solution.title}
                </a>
              ))}
            </div>
          </div>
        </Section>

        {/* Solutions Grid */}
        <Section>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <SolutionCard key={solution.id} solution={solution} index={index} />
            ))}
          </div>
        </Section>

        {/* CTA */}
        <Section className="bg-muted/30">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold font-display mb-4">
              Don't See Your Industry?
            </h2>
            <p className="text-muted-foreground mb-8">
              Our knowledge graph platform is highly adaptable. Contact us to discuss
              how we can tailor our solutions for your specific needs.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">
                Contact Our Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
