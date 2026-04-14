import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeader } from "@/components/layout/Section";
import { useToast } from "@/hooks/use-toast";
import { useForm, ValidationError } from '@formspree/react';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Check,
  Loader2,
} from "lucide-react";

const needTypes = [
  "Drug Discovery",
  "Biomarker Identification",
  "Clinical Decision Support",
  "Knowledge Graph Integration",
  "Custom Research Project",
  "Partnership Inquiry",
  "Other",
];

const faqs = [
  {
    question: "How long does it take to implement your solution?",
    answer:
      "Implementation timelines vary based on scope. A standard knowledge graph integration typically takes 4-8 weeks. Custom projects involving proprietary data may require 3-6 months for full deployment.",
  },
  {
    question: "Can you work with our existing data infrastructure?",
    answer:
      "Yes, our platform is designed to integrate with existing databases, EHR systems, and data warehouses. We support various data formats and can work with your IT team to ensure seamless integration.",
  },
  {
    question: "What level of data security do you provide?",
    answer:
      "We maintain SOC 2 Type II compliance and GDPR/HIPAA standards. All data is encrypted at rest and in transit. We can also deploy on-premise solutions for organizations with strict data residency requirements.",
  },
  {
    question: "Do you offer pilot programs?",
    answer:
      "Yes, we offer 3-month pilot programs that allow you to evaluate our platform with your specific use case before committing to a full implementation.",
  },
  {
    question: "What support do you provide after implementation?",
    answer:
      "We provide ongoing technical support, regular platform updates, and dedicated customer success management. Enterprise clients receive priority support with guaranteed response times.",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [state, handleSubmit] = useForm("xeelyyng");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    needType: "",
    message: "",
  });

  // Show toast when form is successfully submitted
  React.useEffect(() => {
    if (state.succeeded) {
      toast({
        title: "Request submitted!",
        description: "We'll be in touch within 24 hours.",
      });
    }
  }, [state.succeeded, toast]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="page-shell">
        {/* Hero */}
        <Section className="hero-gradient page-hero-tight text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-[2.8rem] md:text-[2.5rem] font-bold font-display leading-[0.92] mb-1">
              Let's Transform Your Research
            </h1>
            <p className="text-xl md:text-[1.35rem] leading-snug text-white/80">
              Request a demo, discuss a project, or learn how D&A MedLabs can
              accelerate your biomedical discoveries.
            </p>
          </div>
        </Section>

        {/* Contact Form & Info */}
        <Section>
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-card border border-border rounded-2xl p-8">
                <h2 className="text-2xl font-bold font-display text-foreground mb-6">
                  Request a Demo
                </h2>

                {state.succeeded ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-success" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Thank You!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Your request has been submitted. Our team will contact you
                      within 24 hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setFormData({
                          firstName: "",
                          lastName: "",
                          company: "",
                          email: "",
                          needType: "",
                          message: "",
                        });
                        window.location.reload(); // Reset form state
                      }}
                    >
                      Submit Another Request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({ ...formData, firstName: e.target.value })
                          }
                          placeholder="John"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({ ...formData, lastName: e.target.value })
                          }
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company / Organization *</Label>
                      <Input
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Acme Pharma"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="john@company.com"
                      />
                      <ValidationError
                        prefix="Email"
                        field="email"
                        errors={state.errors}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="needType">Type of Need *</Label>
                      <Select
                        required
                        value={formData.needType}
                        onValueChange={(value) =>
                          setFormData({ ...formData, needType: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your primary need" />
                        </SelectTrigger>
                        <SelectContent>
                          {needTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <input type="hidden" name="needType" value={formData.needType} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell us about your project or questions..."
                        rows={4}
                      />
                      <ValidationError
                        prefix="Message"
                        field="message"
                        errors={state.errors}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={state.submitting}
                    >
                      {state.submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Request
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-lg font-semibold font-display text-foreground mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Email</div>
                      <a
                        href="mailto:malick.paye@dna-medlabs.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        malick.paye@dna-medlabs.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Location</div>
                      <div className="text-muted-foreground">
                        Lyon, France
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Phone</div>
                      <div className="text-muted-foreground">
                        Available upon request
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold font-display text-foreground mb-2">
                  Quick Response
                </h3>
                <p className="text-sm text-muted-foreground">
                  Our team typically responds within 24 hours during business days.
                  For urgent inquiries, please mention it in your message.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section className="bg-muted/30">
          <SectionHeader
            badge="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers to common questions about working with D&A MedLabs."
          />

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-xl px-6"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
