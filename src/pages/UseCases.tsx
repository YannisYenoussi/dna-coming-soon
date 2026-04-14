import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  Search,
  X,
  ArrowRight,
  FileText,
  Microscope,
  Heart,
  Brain as BrainIcon,
  Dna,
  FlaskConical,
} from "lucide-react";

type UseCase = {
  id: string;
  title: string;
  domain: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  tags: string[];
};

const useCases: UseCase[] = [
  {
    id: "early-diagnosis-sepsis",
    title: "Early Diagnosis of Sepsis",
    domain: "Critical Care",
    category: "Biomarker Discovery",
    description:
      "Identification of a 10-biomarker signature for sepsis diagnosis with more than 90% performance.",
    challenge:
      "Sepsis diagnosis remains complex due to heterogeneous clinical presentations and lack of highly specific biomarkers, leading to delayed or inaccurate detection.",
    solution:
      "We applied a structured biomarker prioritization approach integrating multi-dimensional evidence to identify the most relevant candidates associated with sepsis biology and clinical outcomes.",
    outcome:
      "A 10-biomarker signature was identified, demonstrating diagnostic performance exceeding 90%.",
    metrics: [
      { label: "Biomarkers", value: "10" },
      { label: "Sensitivity", value: "> 90%" },
      { label: "Specificity", value: ">= 90%" },
    ],
    tags: ["Sepsis", "Critical Care", "Biomarkers"],
  },
  {
    id: "bacterial-vs-viral-infection",
    title: "Bacterial vs Viral Infection Differentiation",
    domain: "Immunology",
    category: "Diagnostic Biomarkers",
    description:
      "Identification of two biomarkers with near-perfect sensitivity and specificity to distinguish bacterial from viral infections.",
    challenge:
      "Differentiating bacterial from viral infections is essential for appropriate treatment decisions but remains challenging with current diagnostic tools.",
    solution:
      "We conducted biomarker discovery leveraging integrated biological and clinical evidence to identify candidates with strong discriminatory power.",
    outcome:
      "Two biomarkers were identified with near 100% sensitivity and specificity for distinguishing infection types.",
    metrics: [
      { label: "Biomarkers", value: "2" },
      { label: "Sensitivity", value: "~100%" },
      { label: "Specificity", value: "~100%" },
    ],
    tags: ["Infection", "Immunology", "Diagnostics"],
  },
  {
    id: "alzheimers-drug-repurposing",
    title: "Drug Repurposing for Alzheimer's Disease",
    domain: "Neurology",
    category: "Drug Repurposing",
    description:
      "Identification of 5 repurposable drugs with mechanisms consistent with Alzheimer's disease biology.",
    challenge:
      "Alzheimer's disease lacks effective treatments, and traditional drug development approaches are time-consuming and costly.",
    solution:
      "We applied a drug repurposing strategy based on biological mechanism alignment between existing drugs and Alzheimer's disease pathways.",
    outcome:
      "Five drugs were identified with mechanisms consistent with disease biology, supporting their potential repositioning.",
    metrics: [
      { label: "Drugs", value: "5" },
      { label: "Mechanisms of Action", value: "3" },
      { label: "Biological Plausibility", value: "> 80%" },
    ],
    tags: ["Alzheimer's", "Drug Repurposing", "CNS"],
  },
  {
    id: "skin-disorder-mechanisms",
    title: "Skin Disorder Mechanisms Elucidation",
    domain: "Cosmetics",
    category: "Ingredient Discovery",
    description:
      "Construction of a comprehensive knowledge graph enabling target prioritization and identification of two previously undocumented targets.",
    challenge:
      "Skin disorders involve complex and poorly understood biological mechanisms, limiting the identification of effective therapeutic targets.",
    solution:
      "We developed a large-scale knowledge graph integrating diverse biological data to map disease mechanisms and support target prioritization.",
    outcome:
      "The most comprehensive knowledge graph for skin disorders was generated, leading to the prioritization of targets, including two not previously documented.",
    metrics: [
      { label: "Knowledge Graphs", value: "1" },
      { label: "Targets", value: "5" },
      { label: "Molecules", value: "2" },
    ],
    tags: ["Skin Disorders", "Knowledge Graph", "Targets"],
  },
  {
    id: "interstitial-lung-disease-resistance",
    title: "Interstitial Lung Disease Resistance",
    domain: "Inflammation",
    category: "Mechanism Elucidation",
    description:
      "Prioritization of three resistance mechanisms associated with Osimertinib in interstitial lung disease.",
    challenge:
      "Treatment resistance limits the efficacy of targeted therapies such as Osimertinib, and underlying mechanisms remain insufficiently understood.",
    solution:
      "We investigated potential resistance mechanisms using structured biological analysis and prioritization approaches.",
    outcome:
      "Three resistance mechanisms were prioritized, providing hypotheses to explain reduced treatment efficacy.",
    metrics: [
      { label: "Drug", value: "1" },
      { label: "Mechanisms Prioritized", value: "3" },
      { label: "Time", value: "5 minutes" },
    ],
    tags: ["Interstitial Lung Disease", "Osimertinib", "Resistance"],
  },
  {
    id: "breast-cancer-treatment-comparison",
    title: "Breast Cancer Treatment Comparison",
    domain: "Oncology",
    category: "Precision Medicine",
    description:
      "Characterization and comparison of side effect profiles for two marketed breast cancer therapies.",
    challenge:
      "Understanding and differentiating side effect profiles of approved therapies is critical to optimize treatment selection and patient management.",
    solution:
      "We analyzed and compared the side effect profiles of two commercialized molecules using structured data integration and systematic profiling approaches.",
    outcome:
      "Distinct side effect profiles were characterized, enabling a clearer differentiation between the two therapies.",
    metrics: [
      { label: "Drugs", value: "2" },
      { label: "Side Effects", value: "5" },
      { label: "Time", value: "5 minutes" },
    ],
    tags: ["Breast Cancer", "Precision Medicine", "Safety Profile"],
  },
];

const domains = ["All", "Critical Care", "Immunology", "Neurology", "Cosmetics", "Inflammation", "Oncology"];

const domainIcons: Record<string, React.ReactNode> = {
  Oncology: <Dna className="w-4 h-4" />,
  Neurology: <BrainIcon className="w-4 h-4" />,
  Immunology: <Heart className="w-4 h-4" />,
  Cosmetics: <FlaskConical className="w-4 h-4" />,
  "Critical Care": <Heart className="w-4 h-4" />,
  Inflammation: <Microscope className="w-4 h-4" />,
};

export default function UseCases() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [selectedCase, setSelectedCase] = useState<UseCase | null>(null);

  const filteredCases = useCases.filter((uc) => {
    const matchesSearch =
      searchQuery === "" ||
      uc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDomain = selectedDomain === "All" || uc.domain === selectedDomain;
    return matchesSearch && matchesDomain;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="page-shell">
        {/* Hero */}
        <Section className="hero-gradient page-hero-tight text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-[2.8rem] md:text-[2.5rem] font-bold font-display leading-[0.92] mb-1">
              Real-World Impact
            </h1>
            <p className="text-xl md:text-[1.35rem] leading-snug text-white/80">
              Discover how our platform drives breakthrough discoveries
              across life sciences.
            </p>
          </div>
        </Section>

        {/* Filters */}
        <Section className="border-b border-border bg-background py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search use cases..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 pl-12 text-base"
              />
            </div>

            {/* Domain Filter */}
            <div className="flex flex-wrap gap-3">
              {domains.map((domain) => (
                <button
                  key={domain}
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-4 py-2 rounded-full text-base font-medium transition-colors ${
                    selectedDomain === domain
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>

            {/* Clear Filters */}
            {(searchQuery || selectedDomain !== "All") && (
              <Button
                variant="ghost"
                className="h-12 px-4 text-base"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDomain("All");
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </Section>

        {/* Results */}
        <Section>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCases.map((useCase) => (
              <button
                key={useCase.id}
                onClick={() => setSelectedCase(useCase)}
                className="text-left bg-card border border-border rounded-xl p-6 hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="gap-1">
                    {domainIcons[useCase.domain]}
                    {useCase.domain}
                  </Badge>
                  <Badge variant="outline">{useCase.category}</Badge>
                </div>
                <h3 className="text-lg font-semibold font-display text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {useCase.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {useCase.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {useCase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </button>
            ))}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-16">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No use cases found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search query.
              </p>
            </div>
          )}
        </Section>

        {/* Modal */}
        <Dialog open={!!selectedCase} onOpenChange={() => setSelectedCase(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedCase && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="gap-1">
                      {domainIcons[selectedCase.domain]}
                      {selectedCase.domain}
                    </Badge>
                    <Badge variant="outline">{selectedCase.category}</Badge>
                  </div>
                  <DialogTitle className="text-xl font-display">
                    {selectedCase.title}
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                  <p className="text-muted-foreground">{selectedCase.description}</p>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">The Challenge</h4>
                    <p className="text-sm text-muted-foreground">{selectedCase.challenge}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Our Solution</h4>
                    <p className="text-sm text-muted-foreground">{selectedCase.solution}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Outcome</h4>
                    <p className="text-sm text-muted-foreground">{selectedCase.outcome}</p>
                  </div>

                  <div className="bg-muted rounded-xl p-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      {selectedCase.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="text-2xl font-bold font-display text-primary">
                            {metric.value}
                          </div>
                          <div className="text-xs text-muted-foreground">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedCase.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button className="w-full" asChild>
                    <Link to="/contact">
                      Discuss Similar Project
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </div>
  );
}
