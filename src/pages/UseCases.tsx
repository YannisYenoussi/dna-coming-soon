import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeader } from "@/components/layout/Section";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Search,
  Filter,
  X,
  ArrowRight,
  ExternalLink,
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
    id: "oncology-biomarkers",
    title: "Identifying Novel Biomarkers in Triple-Negative Breast Cancer",
    domain: "Oncology",
    category: "Biomarker Discovery",
    description:
      "Discovery of 12 novel biomarker candidates for early detection of triple-negative breast cancer.",
    challenge:
      "Triple-negative breast cancer (TNBC) lacks targeted therapies due to absence of common receptors. Identifying reliable biomarkers for early detection and treatment response prediction was critical.",
    solution:
      "We constructed a TNBC-specific knowledge graph integrating genomic, proteomic, and clinical trial data. Using link prediction and pathway analysis, we identified proteins with high connectivity to known TNBC mechanisms.",
    outcome:
      "12 novel biomarker candidates were identified, 4 of which have since entered clinical validation studies. Two are now in Phase II trials as companion diagnostics.",
    metrics: [
      { label: "Candidates Found", value: "12" },
      { label: "In Clinical Trials", value: "4" },
      { label: "Time to Discovery", value: "6 months" },
    ],
    tags: ["Breast Cancer", "Biomarkers", "Genomics"],
  },
  {
    id: "drug-repurposing-alzheimers",
    title: "Drug Repurposing for Alzheimer's Disease",
    domain: "Neurology",
    category: "Drug Repurposing",
    description:
      "Identification of 8 existing drugs with potential efficacy in slowing Alzheimer's progression.",
    challenge:
      "Alzheimer's drug development has a 99% failure rate. Identifying existing compounds that could be repurposed would dramatically reduce time and cost to treatment.",
    solution:
      "Graph analysis of drug-target-pathway-disease relationships revealed compounds approved for other indications that target pathways implicated in Alzheimer's pathophysiology.",
    outcome:
      "8 drugs identified for potential repurposing. 3 have entered preclinical studies, with 1 advancing to Phase I trials for Alzheimer's indication.",
    metrics: [
      { label: "Drugs Identified", value: "8" },
      { label: "Preclinical Studies", value: "3" },
      { label: "Cost Savings", value: "$50M+" },
    ],
    tags: ["Alzheimer's", "Drug Repurposing", "CNS"],
  },
  {
    id: "immunotherapy-response",
    title: "Predicting Immunotherapy Response in Melanoma",
    domain: "Immunology",
    category: "Precision Medicine",
    description:
      "Development of a multi-gene signature predicting checkpoint inhibitor response.",
    challenge:
      "Only 30-40% of melanoma patients respond to checkpoint inhibitors. Predicting responders vs. non-responders could optimize treatment selection and reduce unnecessary adverse events.",
    solution:
      "Integrated tumor genomics, immune cell infiltration data, and clinical outcomes into our knowledge graph. Machine learning identified gene expression patterns correlated with response.",
    outcome:
      "A 24-gene signature was developed with 85% accuracy in predicting immunotherapy response, now validated in two independent cohorts.",
    metrics: [
      { label: "Prediction Accuracy", value: "85%" },
      { label: "Genes in Signature", value: "24" },
      { label: "Cohorts Validated", value: "2" },
    ],
    tags: ["Melanoma", "Immunotherapy", "Genomics"],
  },
  {
    id: "rare-disease-diagnosis",
    title: "Accelerating Rare Disease Diagnosis",
    domain: "Rare Diseases",
    category: "Clinical Decision Support",
    description:
      "Reducing diagnostic odyssey for rare genetic diseases from years to weeks.",
    challenge:
      "Patients with rare genetic diseases often wait 5-7 years for diagnosis, seeing multiple specialists. This 'diagnostic odyssey' delays treatment and causes significant suffering.",
    solution:
      "Our clinical decision support tool connects symptoms to rare disease-gene associations, ranking potential diagnoses based on phenotype matching and genetic pathway analysis.",
    outcome:
      "Average time to diagnosis reduced from 4.5 years to 3 weeks in pilot implementation across 5 medical centers.",
    metrics: [
      { label: "Diagnosis Time", value: "3 weeks" },
      { label: "Accuracy Rate", value: "92%" },
      { label: "Centers Using", value: "5" },
    ],
    tags: ["Rare Diseases", "Diagnostics", "Genetic Testing"],
  },
  {
    id: "cosmetic-efficacy",
    title: "Anti-Aging Compound Efficacy Mapping",
    domain: "Cosmetics",
    category: "Ingredient Discovery",
    description:
      "Mapping biological pathways for 50+ anti-aging compounds to support claim substantiation.",
    challenge:
      "Cosmetic companies need scientific evidence for marketing claims. Understanding mechanism of action for active ingredients is essential for regulatory compliance.",
    solution:
      "Built ingredient-pathway-outcome mappings connecting compounds to skin biology. Identified molecular targets and biological pathways for each active ingredient.",
    outcome:
      "Comprehensive mechanism of action documentation for 50+ compounds, supporting successful regulatory submissions in EU and US markets.",
    metrics: [
      { label: "Compounds Mapped", value: "50+" },
      { label: "Claims Supported", value: "120+" },
      { label: "Regulatory Success", value: "100%" },
    ],
    tags: ["Anti-Aging", "Skin Biology", "Regulatory"],
  },
  {
    id: "sepsis-early-detection",
    title: "Early Sepsis Detection Biomarkers",
    domain: "Critical Care",
    category: "Diagnostic Biomarkers",
    description:
      "Identification of a biomarker panel for sepsis detection 24 hours before clinical presentation.",
    challenge:
      "Sepsis mortality increases 7.6% for every hour of delayed treatment. Earlier detection could save thousands of lives annually.",
    solution:
      "Analyzed host-pathogen interaction networks and inflammatory cascades to identify proteins elevated in early-stage sepsis before clinical symptoms manifest.",
    outcome:
      "7-biomarker panel developed with 89% sensitivity for sepsis detection 24 hours pre-clinical onset. Currently in prospective validation study.",
    metrics: [
      { label: "Sensitivity", value: "89%" },
      { label: "Early Detection", value: "24 hrs" },
      { label: "Biomarkers", value: "7" },
    ],
    tags: ["Sepsis", "ICU", "Early Detection"],
  },
];

const domains = ["All", "Oncology", "Neurology", "Immunology", "Rare Diseases", "Cosmetics", "Critical Care"];
const categories = ["All", "Biomarker Discovery", "Drug Repurposing", "Precision Medicine", "Clinical Decision Support", "Ingredient Discovery", "Diagnostic Biomarkers"];

const domainIcons: Record<string, React.ReactNode> = {
  Oncology: <Dna className="w-4 h-4" />,
  Neurology: <BrainIcon className="w-4 h-4" />,
  Immunology: <Heart className="w-4 h-4" />,
  "Rare Diseases": <Microscope className="w-4 h-4" />,
  Cosmetics: <FlaskConical className="w-4 h-4" />,
  "Critical Care": <Heart className="w-4 h-4" />,
};

export default function UseCases() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCase, setSelectedCase] = useState<UseCase | null>(null);

  const filteredCases = useCases.filter((uc) => {
    const matchesSearch =
      searchQuery === "" ||
      uc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDomain = selectedDomain === "All" || uc.domain === selectedDomain;
    const matchesCategory = selectedCategory === "All" || uc.category === selectedCategory;
    return matchesSearch && matchesDomain && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-[5.5rem] lg:pt-24">
        {/* Hero */}
        <Section className="hero-gradient text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Real-World Impact
            </h1>
            <p className="text-lg text-white/80">
              Discover how our knowledge graph platform drives breakthrough discoveries
              across life sciences.
            </p>
          </div>
        </Section>

        {/* Filters */}
        <Section className="py-8 border-b border-border sticky top-16 bg-background/95 backdrop-blur z-40">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search use cases..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Domain Filter */}
            <div className="flex flex-wrap gap-2">
              {domains.map((domain) => (
                <button
                  key={domain}
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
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
            {(searchQuery || selectedDomain !== "All" || selectedCategory !== "All") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDomain("All");
                  setSelectedCategory("All");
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
