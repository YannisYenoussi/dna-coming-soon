import { Link } from "react-router-dom";
import { Mail, Linkedin } from "lucide-react";
import logo from "@/assets/dna_logo1.png"; // updated logo file


const footerLinks = {
  solutions: [
    { label: "Pharma & Biotech", href: "/solutions#pharma" },
    { label: "Hospitals & Clinics", href: "/solutions#hospitals" },
    { label: "Cosmetics", href: "/solutions#cosmetics" },
    { label: "Agro-Food", href: "/solutions#agro" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Technology", href: "/technology" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <div className="flex flex-col items-center">
                <img
                  src={logo}
                  alt="D&A MedLabs"
                  className="h-12 w-auto filter brightness-0 bg-transparent"
                />
                <span className="text-xs mt-1 text-sidebar-foreground/70">
                  d&a medlabs
                </span>
              </div>
            </Link>
            <p className="text-sidebar-foreground/70 text-sm leading-relaxed mb-6 max-w-sm">
              Connecting the dots with AI-powered knowledge graphs for precision medicine 
              and evidence-based clinical decision support.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="mailto:malickpaye@dna-medlabs.com"
                className="p-2 rounded-lg bg-sidebar-accent hover:bg-sidebar-accent/80 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://fr.linkedin.com/company/danda-medlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-sidebar-accent hover:bg-sidebar-accent/80 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-sidebar-foreground">
              Solutions
            </h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-sidebar-foreground">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-sidebar-foreground/70 hover:text-sidebar-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-sidebar-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-sidebar-foreground/50">
              © {new Date().getFullYear()} D&A MedLabs. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
