import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  Biohazard,
  Dna,
  Pill,
  RefreshCcw,
  Share2,
} from "lucide-react";

const solutions = [
  {
    id: "disease-mechanism-elucidation",
    icon: Share2,
    title: "Disease Mechanism Elucidation",
    subtitle:
      "Uncover the biological mechanisms underlying each of the 5,000+ clinical conditions through fully traceable, evidence-based insights derived from global biomedical data.",
    objective:
      "Provide a deep and reliable understanding of disease biology to support target identification, hypothesis generation, and strategic decision-making in biomarker discovery and drug development.",
    howItWorks: [
      "Aggregates large-scale biomedical and clinical data from global sources",
      "Identifies gene-disease-pathway relationships using advanced AI models",
      "Links every insight to traceable scientific evidence such as publications, trials, and omics datasets",
      "Continuously updates knowledge as new data emerges",
    ],
    benefits: [
      "Accelerate discovery by rapidly understanding disease biology",
      "Increase confidence with fully traceable and evidence-backed insights",
      "Reduce research uncertainty through comprehensive mechanism mapping",
      "Enable better decisions across R&D and clinical strategy",
    ],
    color: "text-[#0F3D66]",
    bgColor: "bg-[#0F3D66]/10",
    borderColor: "border-[#0F3D66]",
  },
  {
    id: "molecular-driver-prioritization",
    icon: Dna,
    title: "Molecular Driver Prioritization",
    subtitle:
      "Identify and prioritize the most promising molecular drivers across 5,000+ clinical conditions and 30,000+ candidate biomarkers using a unique structured, multi-dimensional decision framework.",
    objective:
      "Enable confident selection of high-impact biomarkers and targets by systematically evaluating their relevance, evidence strength, and therapeutic potential.",
    howItWorks: [
      "Aggregates biomarker evidence across scientific publications, clinical trials, patents, news, and real-world omics data",
      "Evaluates candidates using a multi-dimensional framework covering biological relevance, analytical availability, clinical validation, regulatory signals, and market readiness",
      "Ranks biomarkers based on their predicted impact and probability of success",
      "Provides fully traceable evidence supporting each prioritization",
    ],
    benefits: [
      "Focus on high-value targets by prioritizing the most relevant biomarkers",
      "Accelerate research decisions with structured and data-driven ranking",
      "Reduce noise and bias in biomarker selection",
      "Increase probability of success in downstream development",
    ],
    color: "text-[#18A779]",
    bgColor: "bg-[#18A779]/10",
    borderColor: "border-[#18A779]",
  },
  {
    id: "therapeutic-opportunities-exploration",
    icon: Pill,
    title: "Therapeutic Opportunities Exploration",
    subtitle:
      "Explore clinical trial repositories, enriched with our probability-of-success prediction algorithms to drive portfolio optimization and deliver actionable competitive intelligence.",
    objective:
      "Identify high-potential therapeutic strategies and opportunities by leveraging predictive analytics on clinical trial outcomes and large-scale clinical evidence.",
    howItWorks: [
      "Aggregates and structures global clinical trial data, including ongoing and completed studies",
      "Enriches trials with proprietary probability-of-success predictions",
      "Identifies patterns across indications, mechanisms, and interventions",
      "Highlights high-potential opportunities based on data-driven signals",
    ],
    benefits: [
      "Uncover new opportunities across indications and therapeutic areas",
      "Prioritize strategies with higher likelihood of success",
      "Accelerate decision-making with predictive clinical insights",
      "Reduce development risk through data-driven evaluation",
    ],
    color: "text-[#1D76C7]",
    bgColor: "bg-[#1D76C7]/10",
    borderColor: "border-[#1D76C7]",
  },
  {
    id: "drug-repurposing-strategies",
    icon: RefreshCcw,
    title: "Drug Repurposing Strategies",
    subtitle:
      "Identify new therapeutic indications for 3,000+ approved drugs by leveraging integrated biological insights and clinical evidence.",
    objective:
      "Unlock new value from existing drugs by systematically identifying repurposing opportunities with strong biological rationale and clinical support.",
    howItWorks: [
      "Integrates gene-disease-drug relationships from large-scale biomedical data",
      "Analyzes clinical trial outcomes and real-world evidence",
      "Identifies mechanistic links supporting new indications",
      "Prioritizes opportunities based on biological plausibility and predicted success",
    ],
    benefits: [
      "Accelerate time-to-market by leveraging existing drugs",
      "Reduce development costs and risk compared to de novo discovery",
      "Expand portfolio value through new indications",
      "Increase success probability with data-driven repurposing strategies",
    ],
    color: "text-[#0E8B98]",
    bgColor: "bg-[#0E8B98]/10",
    borderColor: "border-[#0E8B98]",
  },
  {
    id: "adverse-event-mechanisms-identification",
    icon: Biohazard,
    title: "Adverse Event Mechanisms Identification",
    subtitle:
      "Characterize drug-related adverse events and uncover their underlying biological mechanisms using large-scale real-world data collected worldwide.",
    objective:
      "Transform real-world safety data into actionable biological insights to better understand treatment effects, improve safety profiles, and reveal new therapeutic opportunities.",
    howItWorks: [
      "Aggregates global real-world data on drug safety and adverse events",
      "Identifies patterns and associations between drugs, side effects, and patient populations",
      "Infers underlying biological mechanisms linking adverse events to disease pathways",
      "Connects safety signals with potential therapeutic insights and new indications",
    ],
    benefits: [
      "Improve drug safety understanding through real-world evidence",
      "Uncover hidden biological mechanisms behind adverse events",
      "Identify new therapeutic opportunities from unexpected drug effects",
      "Enhance decision-making across clinical development and post-market strategy",
    ],
    color: "text-[#2ABF9B]",
    bgColor: "bg-[#2ABF9B]/10",
    borderColor: "border-[#2ABF9B]",
  },
];

function SolutionCard({ solution }: { solution: typeof solutions[0] }) {
  return (
    <article
      id={solution.id}
      className={`scroll-mt-28 flex h-full flex-col rounded-[1.5rem] border ${solution.borderColor} bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover`}
    >
      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${solution.bgColor}`}>
          <solution.icon className={`h-6 w-6 ${solution.color}`} />
      </div>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold font-display text-foreground">{solution.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{solution.subtitle}</p>
      </div>

      <div className="mt-auto flex items-center justify-end gap-2 pt-6">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          View details
        </span>
        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${solution.bgColor}`}>
          <ArrowRight className={`h-3.5 w-3.5 ${solution.color}`} />
        </div>
      </div>
    </article>
  );
}

export default function Solutions() {
  const [selectedSolution, setSelectedSolution] = useState<(typeof solutions)[0] | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="page-shell">
        {/* Hero */}
        <Section className="hero-gradient page-hero-tight text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-[2.5rem] md:text-[2.5rem] font-bold font-display leading-[0.92] mb-1">
              Full potential of knowledge graphs.
            </h1>
            <p className="text-xl md:text-[1.4rem] leading-snug text-white/80">
              We support the entire drug development journey with a suite of
              services designed to de-risk R&D and accelerate time-to-market.
            </p>
          </div>
        </Section>

        {/* Solutions Flow */}
        <Section>
          <div className="grid gap-6 items-stretch md:grid-cols-2 xl:grid-cols-5">
            {solutions.map((solution) => (
              <button
                key={solution.id}
                type="button"
                onClick={() => setSelectedSolution(solution)}
                className="block h-full w-full text-left"
              >
                <SolutionCard solution={solution} />
              </button>
            ))}
          </div>
        </Section>

        <Dialog open={!!selectedSolution} onOpenChange={(open) => !open && setSelectedSolution(null)}>
          <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto">
            {selectedSolution && (
              <>
                <DialogHeader>
                  <div className="mb-4 flex items-start gap-4">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${selectedSolution.bgColor}`}>
                      <selectedSolution.icon className={`h-7 w-7 ${selectedSolution.color}`} />
                    </div>
                    <div>
                      <DialogTitle className="text-2xl font-display text-left">
                        {selectedSolution.title}
                      </DialogTitle>
                      <p className="mt-2 text-base leading-7 text-muted-foreground text-left">
                        {selectedSolution.subtitle}
                      </p>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  <div>
                          <h4 className="mb-2 text-base font-semibold text-foreground">Overview</h4>
                          <p className="text-sm leading-6 text-muted-foreground">
                      {selectedSolution.subtitle}
                    </p>
                  </div>

                  <div>
                          <h4 className="mb-2 text-base font-semibold text-foreground">Objective</h4>
                          <p className="text-sm leading-6 text-muted-foreground">
                      {selectedSolution.objective}
                    </p>
                  </div>

                  <div>
                          <h4 className="mb-2 text-base font-semibold text-foreground">How it works</h4>
                          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                      {selectedSolution.howItWorks.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                        <div className="rounded-2xl bg-muted/35 p-4">
                          <h4 className="mb-3 text-base font-semibold text-foreground">Key Benefits</h4>
                          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                      {selectedSolution.benefits.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full" asChild>
                    <Link to="/contact">
                      Contact Our Team
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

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
