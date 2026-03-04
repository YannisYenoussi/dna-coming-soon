import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Cpu, Database, Layers, Mail } from "lucide-react";

export default function Team() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-16">
        {/* Hero Section */}
        <Section className="py-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">About DNA MedLabs</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              DNA MedLabs develops AI-powered platforms for biomedical research and
              biomarker discovery, combining advanced machine learning with scientific
              data integration to accelerate translational research.
            </p>
          </div>
        </Section>

        {/* Mission Section */}
        <Section>
          <SectionHeader
            badge="Mission"
            title="Our Mission"
            description="Accelerating biomedical discovery using artificial intelligence, knowledge graphs, and scientific data integration."
          />
          <div className="max-w-3xl mx-auto px-4 text-center mt-6">
            <p className="text-muted-foreground">
              We accelerate biomedical discovery by unifying heterogeneous scientific
              data, applying state-of-the-art AI, and delivering interpretable
              knowledge graphs that help researchers generate testable hypotheses
              faster.
            </p>
          </div>
        </Section>

        {/* What We Do Section */}
        <Section className="pt-10">
          <SectionHeader
            badge="What We Do"
            title="Areas of Focus"
            description="Three core capabilities that power our platform."
          />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 px-4">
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

        {/* Founder Section */}
        <Section className="pt-12">
          <SectionHeader badge="Founder" title="Founding Team" description="Meet our founder and scientific lead." />

          <div className="mt-8 max-w-4xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-full md:w-48 flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=600&fit=crop&crop=faces"
                  alt="Founder portrait"
                  className="w-48 h-48 rounded-lg object-cover"
                />
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-semibold">Malick Paye</h3>
                <p className="text-sm text-primary font-medium mb-3">Founder & CEO</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Vision Section */}
        <Section className="pt-12">
          <SectionHeader
            badge="Vision"
            title="Our Vision"
            description="Building advanced AI systems that help researchers understand biological mechanisms and discover new therapeutic opportunities."
          />

          <div className="mt-6 max-w-3xl mx-auto px-4 text-center">
            <p className="text-muted-foreground">
              We envision a future where AI augments scientific intuition, enabling
              researchers to uncover complex biological relationships more rapidly
              and reliably, ultimately translating into new diagnostics and therapies.
            </p>
          </div>
        </Section>

        {/* Final CTA Section */}
        <Section className="py-12">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>
            <p className="text-muted-foreground mb-6">
              Interested in collaborating or learning more? Contact us to discuss
              partnerships, research projects, or product demos.
            </p>
            <Button asChild>
              <Link to="/contact">Contact DNA MedLabs</Link>
            </Button>
            <div className="mt-4 text-sm text-muted-foreground flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <a href="mailto:malickpaye@dna-medlabs.com" className="underline hover:text-foreground">
                malickpaye@dna-medlabs.com
              </a>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
