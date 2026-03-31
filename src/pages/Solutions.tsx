import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import {
  FlaskConical,
  Stethoscope,
  Sparkles,
  Leaf,
  Building2,
  ArrowRight,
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
      "Access 40M+ scientific documents instantly",
    ],
    outcome:
      "Improve trial design with better patient selection, reduce protocol amendments, and uncover biological drivers of clinical outcomes.",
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
    outcome:
      "Reduce diagnostic uncertainty, shorten time-to-treatment, and improve patient outcomes through personalized care pathways.",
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
    outcome:
      "Bring new, scientifically validated cosmetic ingredients to market faster while ensuring safety and efficacy.",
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
    outcome:
      "Accelerate product development and substantiate health claims with evidence-backed mechanisms.",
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
    outcome:
      "Enable faster, more impactful research by surfacing relevant insights and connections across disciplines.",
  },
];

function SolutionCard({ solution, index }: { solution: typeof solutions[0]; index: number }) {
  return (
    <div
      id={solution.id}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-card-hover transition-all duration-300 scroll-mt-24"
    >
      {/* Header */}
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className={`w-14 h-14 rounded-xl ${solution.lightColor} flex items-center justify-center`}> 
            <solution.icon className={`w-7 h-7 ${solution.color} p-1 rounded`} />
          </div>
          <div>
            <h3 className="text-2xl font-bold font-display">{solution.title}</h3>
            <p className="text-muted-foreground">{solution.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Challenge */}
        <div>
          <h4 className="text-lg font-semibold mb-1">Challenge</h4>
          <p className="text-muted-foreground">{solution.problem}</p>
        </div>

        {/* What DNA MedLabs Provides */}
        <div>
          <h4 className="text-lg font-semibold mb-1">What DNA MedLabs Provides</h4>
          <p className="text-muted-foreground mb-2">{solution.solution}</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {solution.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>

        {/* Outcome */}
        {solution.outcome && (
          <div className="rounded-lg bg-secondary/5 p-4 text-sm">
            <strong>Outcome</strong>
            <p className="mt-1 text-muted-foreground">{solution.outcome}</p>
          </div>
        )}





      </div>
    </div>
  );
}

export default function Solutions() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-[5.5rem] lg:pt-24">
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
