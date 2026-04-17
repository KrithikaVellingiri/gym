"use client";

import { useState } from "react";
import Image from "next/image";
import { Trainer, classes } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, CalendarDays } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

interface TrainerCardProps {
  trainer: Trainer;
}

export default function TrainerCard({ trainer }: TrainerCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  // Filter classes for this trainer, or use a fallback if none exist
  const trainerClasses = classes.filter((c) => c.trainer === trainer.name);
  
  // Fallback mock times if no specific classes found for the trainer
  const mockTimes = [
    { id: "t1", name: `${trainer.specialization} Focus`, day: "MON", time: "07:00 — 08:00" },
    { id: "t2", name: `1-on-1 Session`, day: "TUE", time: "10:30 — 11:30" },
    { id: "t3", name: `${trainer.category} Clinic`, day: "THU", time: "18:00 — 19:00" },
  ];

  const availableOptions = trainerClasses.length > 0 
    ? trainerClasses.map(c => ({ id: c.id, name: c.name, day: c.day, time: c.time }))
    : mockTimes;

  const handleConfirm = () => {
    if (!selectedClass) return;
    
    setIsSuccess(true);
    setTimeout(() => {
      setIsOpen(false);
      setTimeout(() => {
        setIsSuccess(false);
        setSelectedClass(null);
      }, 300);
    }, 2000);
  };

  return (
    <>
      <div className="group cursor-pointer">
        {/* Image */}
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-shadow duration-500">
          <Image
            src={trainer.image}
            alt={trainer.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          {/* Role badge */}
          <div className="absolute bottom-4 left-4">
            <span className="bg-accent text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg">
              {trainer.role}
            </span>
          </div>
        </div>

        {/* Info */}
        <h3 className="font-heading text-lg font-bold uppercase text-navy tracking-wide group-hover:text-accent transition-colors duration-300">
          {trainer.name}
        </h3>
        <p className="text-accent text-xs font-bold uppercase tracking-widest mt-1">
          {trainer.specialization}
        </p>
        <p className="text-gray-500 text-sm mt-2 leading-relaxed line-clamp-2">
          {trainer.bio}
        </p>

        {/* CTA */}
        <Button
          onClick={() => setIsOpen(true)}
          variant="outline"
          className="mt-4 border-accent text-accent hover:bg-accent hover:text-white font-heading text-xs tracking-widest rounded-lg transition-all duration-300 hover:shadow-md"
        >
          BOOK SESSION
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          {!isSuccess ? (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden">
                    <Image
                      src={trainer.image}
                      alt={trainer.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-heading">{trainer.name}</DialogTitle>
                    <p className="text-sm text-accent font-semibold">{trainer.specialization}</p>
                  </div>
                </div>
                <DialogDescription>
                  Select an available class or time slot to book a session.
                </DialogDescription>
              </DialogHeader>

              <div className="py-4 space-y-3">
                <h4 className="font-semibold text-sm text-navy uppercase tracking-wider mb-2">Available Slots</h4>
                <div className="grid gap-2 text-sm">
                  {availableOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedClass(option.id)}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border text-left transition-all ${
                        selectedClass === option.id
                          ? "border-accent bg-accent/5 ring-1 ring-accent"
                          : "border-gray-200 hover:border-accent/40 hover:bg-gray-50"
                      }`}
                    >
                      <span className="font-medium text-navy">{option.name}</span>
                      <div className="flex items-center gap-3 text-gray-500 mt-1 sm:mt-0 text-xs">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="h-3 w-3" />
                          {option.day}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {option.time}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <DialogFooter className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" onClick={() => setIsOpen(false)} className="w-full sm:w-auto">
                  Cancel
                </Button>
                <Button 
                  onClick={handleConfirm} 
                  disabled={!selectedClass}
                  className="w-full sm:w-auto bg-navy hover:bg-navy/90 text-white disabled:opacity-50"
                >
                  Confirm Booking
                </Button>
              </DialogFooter>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 space-y-4 text-center">
              <div className="h-16 w-16 bg-navy rounded-full flex items-center justify-center mb-2">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <DialogTitle className="text-2xl font-heading text-navy">
                Session Booked!
              </DialogTitle>
              <DialogDescription className="text-base text-gray-600">
                You&apos;re all set with {trainer.name}. We&apos;ve added this session to your schedule.
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
