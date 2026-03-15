
import Link from "next/link";
import { Logo } from "./logo";

const featureLinks = [
    { href: "/appointments", label: "Appointments" },
    { href: "/symptom-checker", label: "AI Checker" },
    { href: "/video-consultation", label: "Video Consult" },
    { href: "/pharmacies", label: "Pharmacies" },
];

const resourceLinks = [
    { href: "/community", label: "Community Hub" },
    { href: "/treatment-guide", label: "Treatment Guides" },
    { href: "/health-record", label: "Health Records" },
];

const companyLinks = [
    { href: "#", label: "About Us" },
    { href: "#", label: "Contact" },
    { href: "#", label: "Careers" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo className="h-12 w-auto" />
            <p className="text-sm text-muted-foreground">
              Simple, accessible healthcare for your community.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Features</h3>
            <ul className="mt-4 space-y-2">
              {featureLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Resources</h3>
            <ul className="mt-4 space-y-2">
              {resourceLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-2">
              {companyLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
                &copy; {currentYear} Arogya. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                    Privacy Policy
                </Link>
                 <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                    Terms of Service
                </Link>
            </div>
        </div>

      </div>
    </footer>
  );
}
