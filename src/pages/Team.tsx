import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Compass, Cpu, Database, Eye, HeartHandshake, Layers, Mail } from "lucide-react";
import malickPhoto from "@/assets/Malick_paye.jpeg";
import guillaumePhoto from "@/assets/Guillaume_Monneret.jpg";
import jeanMarcPhoto from "@/assets/Jean_marc.jpeg";

export default function Team() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="page-shell">
        {/* Hero Section */}
        <Section className="hero-gradient page-hero-tight text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-[2.8rem] md:text-[2.5rem] font-bold font-display leading-[0.92] mb-1">About D&amp;A MedLabs</h1>
            <p className="text-xl md:text-[1.35rem] leading-snug text-white/80 max-w-3xl mx-auto">
              D&amp;A MedLabs develops AI-powered platforms for biomedical research and biomarker discovery, combining advanced machine learning with scientific data integration to accelerate translational research.
            </p>
          </div>
        </Section>

        {/* Mission Vision Values Section */}
        <Section className="py-10 md:py-12">
          <SectionHeader
            badge="Our Foundation"
            title="Mission, Vision & Values"
            description="The principles that guide how D&amp;A MedLabs builds impactful healthcare innovation."
            className="mb-8"
          />

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 px-4">
            <article className="bg-card border border-border rounded-lg p-6 flex flex-col gap-4">
              <Compass className="w-8 h-8 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Our Mission</h3>
              <p className="text-sm text-muted-foreground">
                We accelerate biomedical discovery by unifying heterogeneous scientific
                data, applying state-of-the-art AI, and delivering interpretable
                knowledge graphs that help researchers generate testable hypotheses faster.
              </p>
            </article>

            <article className="bg-card border border-border rounded-lg p-6 flex flex-col gap-4">
              <Eye className="w-8 h-8 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Our Vision</h3>
              <p className="text-sm text-muted-foreground">
                We envision a future where AI augments scientific intuition, enabling
                researchers to uncover complex biological relationships more rapidly
                and reliably, ultimately translating into new diagnostics and therapies.
              </p>
            </article>

            <article className="bg-card border border-border rounded-lg p-6 flex flex-col gap-4">
              <HeartHandshake className="w-8 h-8 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Our Values</h3>
              <p className="text-sm text-muted-foreground">
                We combine scientific rigor, data excellence, and a patient-first mindset
                to deliver trustworthy, impactful innovations in healthcare.
              </p>
            </article>
          </div>
        </Section>

        {/* Founder Section */}
        <Section className="py-10 md:py-12">
          <SectionHeader badge="Executive Team" title="Founder" description="Meet the founder behind D&amp;A MedLabs." className="mb-8" />
          <div className="mt-6 max-w-6xl mx-auto px-4">
            <div className="max-w-xl mx-auto">
              <article className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center shadow-sm">
                <img
                  src={malickPhoto}
                  alt="Malick Paye portrait"
                  className="w-48 h-48 rounded-xl object-cover object-top mx-auto"
                />
                <h3 className="text-2xl font-semibold mt-5">Malick PAYE</h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-xs">Vision and Execution</p>
              </article>
            </div>

            <div className="mt-10">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold">Scientific Advisors</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Expert scientific guidance supporting our research direction.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
                <article className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center shadow-sm">
                  <img
                    src={guillaumePhoto}
                    alt="Guillaume Monneret portrait"
                    className="w-40 h-40 rounded-xl object-cover"
                  />
                  <h4 className="text-xl font-semibold mt-4">Guillaume MONNERET</h4>
                  <p className="text-sm text-muted-foreground mt-2">
                    <span className="italic">Professor Immunology - HEH</span>
                  </p>
                </article>

                <article className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center shadow-sm">
                  <img
                    src={jeanMarcPhoto}
                    alt="Jean Marc Cavaillon portrait"
                    className="w-40 h-40 rounded-xl object-cover object-top"
                  />
                  <h4 className="text-xl font-semibold mt-4">Jean Marc CAVAILLON</h4>
                  <p className="text-sm text-muted-foreground mt-2">
                    <span className="italic">Honorary Professor - Institut Pasteur</span>
                  </p>
                </article>
              </div>
            </div>
          </div>
        </Section>

        {/* What We Do Section */}
        <Section className="py-10 md:py-12">
          <SectionHeader
            badge="What We Do"
            title="Areas of Focus"
            description="Three core capabilities that power our platform."
            className="mb-8"
          />

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 px-4">
            <article className="bg-card border border-border rounded-lg p-6 flex flex-col gap-4">
              <Cpu className="w-8 h-8 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">AI for Biomedical Discovery</h3>
              <p className="text-sm text-muted-foreground">
                Applying machine learning and generative models to identify candidate
                biomarkers, predict mechanisms, and prioritize experiments.
              </p>
            </article>

            <article className="bg-card border border-border rounded-lg p-6 flex flex-col gap-4">
              <Layers className="w-8 h-8 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Knowledge Graph Technology</h3>
              <p className="text-sm text-muted-foreground">
                Building connected, queryable graphs that represent relationships between
                genes, proteins, pathways, literature, and clinical evidence.
              </p>
            </article>

            <article className="bg-card border border-border rounded-lg p-6 flex flex-col gap-4">
              <Database className="w-8 h-8 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Scientific Data Intelligence</h3>
              <p className="text-sm text-muted-foreground">
                Integrating and harmonizing multi-omics, literature, and clinical datasets
                to surface reproducible, evidence-based insights.
              </p>
            </article>
          </div>
        </Section>

        {/* Final CTA Section */}
        <Section className="py-10 md:py-12">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>
            <p className="text-muted-foreground mb-4">
              Interested in collaborating or learning more? Contact us to discuss partnerships, research projects, or product demos.
            </p>
            <Button asChild>
              <Link to="/contact">Contact D&amp;A MedLabs</Link>
            </Button>
            <div className="mt-4 text-sm text-muted-foreground flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <a href="mailto:malick.paye@dna-medlabs.com" className="underline hover:text-foreground">
                malick.paye@dna-medlabs.com
              </a>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
