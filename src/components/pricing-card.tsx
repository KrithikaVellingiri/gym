"use client";

import { useState } from "react";
import { Plan } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Check, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

interface PricingCardProps {
  plan: Plan;
  isAnnual: boolean;
}

export default function PricingCard({ plan, isAnnual }: PricingCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
  const period = isAnnual ? "/yr" : "/mo";

  const handleConfirm = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsOpen(false);
      setTimeout(() => setIsSuccess(false), 300);
    }, 2000);
  };

  return (
    <>
      <div
        className={`relative rounded-2xl p-8 flex flex-col ${
          plan.highlighted || isSuccess
            ? "bg-accent text-white shadow-2xl scale-[1.05] z-10 transition-all"
            : "bg-white text-navy border border-gray-200 transition-all hover:border-accent/30"
        }`}
      >
        {(plan.highlighted || isSuccess) && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 transition-all">
            <span className="bg-navy text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full">
              {isSuccess ? "ACTIVE PLAN" : "MOST POPULAR"}
            </span>
          </div>
        )}

        <h3 className="font-heading text-2xl font-bold">{plan.name}</h3>
        <p
          className={`text-sm mt-1 ${
            plan.highlighted || isSuccess ? "text-white/80" : "text-gray-500"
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
              plan.highlighted || isSuccess ? "text-white/70" : "text-gray-400"
            }`}
          >
            {period}
          </span>
        </div>

        <ul className="space-y-3 flex-1">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check
                className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                  plan.highlighted || isSuccess ? "text-white" : "text-accent"
                }`}
              />
              <span className={`text-sm ${plan.highlighted || isSuccess ? "text-white/90" : "text-gray-600"}`}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <Button
          onClick={() => !isSuccess && setIsOpen(true)}
          className={`mt-8 w-full font-heading tracking-widest text-sm h-12 rounded-lg transition-all ${
            plan.highlighted || isSuccess
              ? "bg-white text-accent hover:bg-gray-100"
              : "bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white"
          }`}
          variant={plan.highlighted || isSuccess ? "default" : "outline"}
          disabled={isSuccess}
        >
          {isSuccess ? "ACTIVATED" : plan.cta}
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          {!isSuccess ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-heading mb-2">Confirm {plan.name} Plan</DialogTitle>
                <DialogDescription className="text-base text-gray-600">
                  You are about to select the {plan.name} plan for ₹{price.toLocaleString("en-IN")}{period}.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <h4 className="font-semibold text-sm text-navy mb-3 uppercase tracking-wider">Plan Benefits</h4>
                <ul className="space-y-2">
                  {plan.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="h-4 w-4 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <DialogFooter className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" onClick={() => setIsOpen(false)} className="w-full sm:w-auto">
                  Cancel
                </Button>
                <Button onClick={handleConfirm} className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white">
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
                {plan.id === "essential" ? "Trial Started!" : "Membership Activated!"}
              </DialogTitle>
              <DialogDescription className="text-base">
                Welcome to the {plan.name} tier. Your journey begins now.
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
