"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { plans, Plan, featureComparison, heroImages } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function MembershipPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [successState, setSuccessState] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-navy py-20 sm:py-28 overflow-hidden">
        <Image
          src={heroImages.membership}
          alt="Gym membership"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 to-navy" />
        <div className="relative max-w-7xl mx-auto section-padding text-center">
          <h1 className="heading-xl text-white">
            CHOOSE YOUR <span className="text-accent italic">EDGE.</span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto mt-6">
            Precision engineering for the human body. Select a tier that matches
            your intensity. High-performance access starts here.
          </p>
        </div>
      </section>

      {/* Pricing Toggle + Cards */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          {/* Toggle */}
          <div className="flex justify-center mb-16">
            <div className="inline-flex items-center bg-white rounded-full p-1 border border-gray-200 shadow-sm">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  !isAnnual
                    ? "bg-navy text-white shadow-md"
                    : "text-gray-500 hover:text-navy"
                }`}
              >
                MONTHLY
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isAnnual
                    ? "bg-navy text-white shadow-md"
                    : "text-gray-500 hover:text-navy"
                }`}
              >
                ANNUAL
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {plans.map((plan) => {
              const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
              const period = isAnnual ? "/yr" : "/mo";
              const isSelected = successState && selectedPlan?.id === plan.id;

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl p-8 flex flex-col transition-all duration-500 hover:-translate-y-1 ${
                    isSelected
                      ? "bg-accent/5 text-navy border-2 border-accent scale-[1.05] shadow-2xl z-20"
                      : plan.highlighted
                      ? "bg-accent text-white shadow-2xl shadow-accent/20 md:scale-[1.05] z-10"
                      : "bg-white text-navy border border-gray-200 hover:shadow-xl"
                  }`}
                >
                  {(plan.highlighted || isSelected) && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 transition-all">
                      <span className={`text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full whitespace-nowrap shadow-lg ${
                        isSelected ? "bg-accent text-white" : "bg-navy text-white"
                      }`}>
                        {isSelected ? "ACTIVE PLAN" : "MOST POPULAR"}
                      </span>
                    </div>
                  )}

                  <h3 className="font-heading text-2xl font-bold">{plan.name}</h3>
                  <p
                    className={`text-sm mt-1 ${
                      plan.highlighted && !isSelected ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-6 mb-6">
                    <span className="font-heading text-4xl font-bold">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span
                      className={`text-sm ml-1 ${
                        plan.highlighted && !isSelected ? "text-white/70" : "text-gray-400"
                      }`}
                    >
                      {period}
                    </span>
                  </div>

                  <ul className="space-y-3 flex-1">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check
                          className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                            plan.highlighted && !isSelected ? "text-white" : "text-accent"
                          }`}
                        />
                        <span
                          className={`text-sm ${
                            plan.highlighted && !isSelected ? "text-white/90" : "text-gray-600"
                          }`}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => {
                      if (!successState || selectedPlan?.id !== plan.id) {
                        setSelectedPlan(plan);
                        setIsDialogOpen(true);
                        setSuccessState(false);
                      }
                    }}
                    className={`mt-8 w-full font-heading tracking-widest text-sm h-12 rounded-lg transition-all duration-300 ${
                      isSelected
                        ? "bg-accent text-white shadow-lg"
                        : plan.highlighted
                        ? "bg-white text-accent hover:bg-gray-100 shadow-lg"
                        : "bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white"
                    }`}
                    variant={plan.highlighted && !isSelected ? "default" : "outline"}
                    disabled={isSelected}
                  >
                    {isSelected ? "ACTIVATED" : plan.cta}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto section-padding">
          <h2 className="heading-md text-navy text-center mb-12">
            FEATURE <span className="text-accent">COMPARISON</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 pr-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Access & Facilities
                  </th>
                  <th className="text-center py-4 px-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Essential
                  </th>
                  <th className="text-center py-4 px-4 text-xs font-bold uppercase tracking-widest text-accent">
                    Pro
                  </th>
                  <th className="text-center py-4 px-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Elite
                  </th>
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 pr-4 text-sm text-gray-700 italic">
                      {row.feature}
                    </td>
                    <td className="text-center py-4 px-4">
                      <CellValue value={row.essential} />
                    </td>
                    <td className="text-center py-4 px-4 font-medium">
                      <CellValue value={row.pro} highlight />
                    </td>
                    <td className="text-center py-4 px-4">
                      <CellValue value={row.elite} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bottom CTAs */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-xl overflow-hidden aspect-[16/9] group shadow-lg">
              <Image
                src={heroImages.corporate}
                alt="Corporate fitness"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-heading text-white text-2xl font-bold italic uppercase drop-shadow-lg">
                  Corporate Teams
                </h3>
                <p className="text-white/60 text-sm mt-1">
                  Special rates for high-performance units and
                  corporate wellness partners.
                </p>
                <button className="flex items-center gap-2 text-white text-sm font-bold uppercase tracking-widest mt-3 hover:text-accent transition-colors">
                  LEARN MORE <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden aspect-[16/9] group shadow-lg">
              <Image
                src={heroImages.dayPass}
                alt="Day pass"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-heading text-white text-2xl font-bold italic uppercase drop-shadow-lg">
                  Day Passes
                </h3>
                <p className="text-white/60 text-sm mt-1">
                  Just visiting? Experience the kinetic standard for
                  24 hours.
                </p>
                <button className="flex items-center gap-2 text-white text-sm font-bold uppercase tracking-widest mt-3 hover:text-accent transition-colors">
                  GET PASS <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Shared Dialog for Memberships */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          {!successState ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-heading mb-2">Confirm {selectedPlan?.name} Plan</DialogTitle>
                <DialogDescription className="text-base text-gray-600">
                  You are about to select the {selectedPlan?.name} plan for ₹{selectedPlan ? (isAnnual ? selectedPlan.annualPrice : selectedPlan.monthlyPrice).toLocaleString("en-IN") : ''}{isAnnual ? '/yr' : '/mo'}.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <h4 className="font-semibold text-sm text-navy mb-3 uppercase tracking-wider">Plan Benefits</h4>
                <ul className="space-y-2">
                  {selectedPlan?.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="h-4 w-4 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <DialogFooter className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="w-full sm:w-auto">
                  Cancel
                </Button>
                <Button 
                  onClick={() => {
                    setSuccessState(true);
                    setTimeout(() => {
                      setIsDialogOpen(false);
                      // Don't reset successState here so the card stays highlighted in the UI
                    }, 2000);
                  }} 
                  className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white"
                >
                  Confirm & Activate
                </Button>
              </DialogFooter>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 space-y-4 text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-2xl font-heading text-navy">
                {selectedPlan?.id === "essential" ? "Trial Started!" : "Membership Activated!"}
              </DialogTitle>
              <DialogDescription className="text-base text-gray-600">
                Welcome to the {selectedPlan?.name} tier. Your journey begins now.
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CellValue({ value, highlight }: { value: string; highlight?: boolean }) {
  if (value === "✓") {
    return <Check className={`h-4 w-4 mx-auto ${highlight ? "text-accent" : "text-green-500"}`} />;
  }
  if (value === "✗") {
    return <X className="h-4 w-4 mx-auto text-gray-300" />;
  }
  return (
    <span className={`text-sm ${highlight ? "text-accent font-bold" : "text-gray-600"}`}>
      {value}
    </span>
  );
}
