"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/membership", label: "Membership" },
  { href: "/classes", label: "Classes" },
  { href: "/trainers", label: "Trainers" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-navy border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 section-padding">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Dumbbell className="h-6 w-6 text-accent" />
          <span className="font-heading text-white text-lg font-bold tracking-wider">
            IRONEDGE
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-accent"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 text-sm">
              Login
            </Button>
          </Link>
          <Link href="/membership">
            <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-sm tracking-wider px-6 rounded-lg">
              JOIN NOW
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <button className="text-white p-2">
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-navy border-white/10 w-80 p-0">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Dumbbell className="h-5 w-5 text-accent" />
                  <span className="font-heading text-white text-lg font-bold tracking-wider">
                    IRONEDGE
                  </span>
                </div>
              </div>

              {/* Nav Links */}
              <div className="flex flex-col py-4">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className={`px-6 py-4 text-base font-medium transition-colors ${
                        pathname === link.href
                          ? "text-accent bg-white/5"
                          : "text-white/80 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href="/dashboard"
                    className="px-6 py-4 text-base font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    Dashboard
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href="/admin"
                    className="px-6 py-4 text-base font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    Admin
                  </Link>
                </SheetClose>
              </div>

              {/* Bottom CTA */}
              <div className="mt-auto p-6 border-t border-white/10 space-y-3">
                <SheetClose asChild>
                  <Link href="/login" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-white/20 text-white hover:bg-white/10 font-heading tracking-wider"
                    >
                      LOGIN
                    </Button>
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/membership" className="block">
                    <Button className="w-full bg-accent hover:bg-accent-dark text-white font-heading tracking-wider">
                      JOIN NOW
                    </Button>
                  </Link>
                </SheetClose>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
