import Link from "next/link";
import { Dumbbell } from "lucide-react";

const footerLinks = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "FAQ" },
  { href: "#", label: "Careers" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto section-padding py-12">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Link href="/" className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-accent" />
            <span className="font-heading text-navy text-lg font-bold tracking-widest">
              IRONEDGE
            </span>
          </Link>
        </div>

        {/* Links */}
        <div className="flex justify-center gap-8 mb-6">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-gray-500 hover:text-navy tracking-widest uppercase transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-center text-xs text-gray-400 tracking-wider">
          © 2024 IRONEDGE GYM. THE KINETIC STANDARD.
        </p>
      </div>
    </footer>
  );
}
