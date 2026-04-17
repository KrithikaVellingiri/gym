"use client";

import { useState } from "react";
import Image from "next/image";
import { ClassItem } from "@/lib/data";
import { useBooking } from "@/lib/booking-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Clock, User, MapPin, CheckCircle2, Flame } from "lucide-react";

interface BookingModalProps {
  classItem: ClassItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BookingModal({ classItem, open, onOpenChange }: BookingModalProps) {
  const { addBooking } = useBooking();
  const [step, setStep] = useState<"details" | "success">("details");

  if (!classItem) return null;

  const isFull = classItem.spotsLeft === 0;

  const handleConfirm = () => {
    addBooking({
      className: classItem.name,
      classImage: classItem.image,
      trainer: classItem.trainer,
      date: `2024-09-${classItem.day === "MON" ? "16" : classItem.day === "TUE" ? "17" : "18"}`,
      time: classItem.time,
      category: classItem.category,
    });
    setStep("success");
  };

  const handleClose = () => {
    setStep("details");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl border-0 shadow-2xl bg-white">
        {step === "details" ? (
          <>
            {/* Image Header */}
            <div className="relative h-48 w-full">
              <Image
                src={classItem.image}
                alt={classItem.name}
                fill
                sizes="448px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className={`${classItem.categoryColor} text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg`}>
                  {classItem.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4">
                <h3 className="font-heading text-white text-2xl font-bold uppercase drop-shadow-lg">
                  {classItem.name}
                </h3>
              </div>
            </div>

            {/* Details */}
            <div className="p-6 space-y-5 bg-white">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Clock className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Time</p>
                    <p className="text-sm font-semibold text-gray-900">{classItem.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
                    <User className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Trainer</p>
                    <p className="text-sm font-semibold text-gray-900">{classItem.trainer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Location</p>
                    <p className="text-sm font-semibold text-gray-900">Studio A</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Flame className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Spots</p>
                    <p className={`text-sm font-semibold ${isFull ? "text-gray-400" : classItem.spotsLeft <= 5 ? "text-accent" : "text-green-600"}`}>
                      {isFull ? "Waitlist" : `${classItem.spotsLeft}/${classItem.totalSpots}`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Spot utilization bar */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Capacity</span>
                  <span className="text-[10px] font-bold text-gray-500 tracking-widest">
                    {Math.round(((classItem.totalSpots - classItem.spotsLeft) / classItem.totalSpots) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${isFull ? "bg-red-500" : classItem.spotsLeft <= 5 ? "bg-accent" : "bg-green-500"}`}
                    style={{ width: `${((classItem.totalSpots - classItem.spotsLeft) / classItem.totalSpots) * 100}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 h-12 font-heading tracking-widest text-sm rounded-lg border-gray-300 text-gray-700 hover:bg-gray-50"
                  onClick={handleClose}
                >
                  CANCEL
                </Button>
                <Button
                  className="flex-1 h-12 bg-accent hover:bg-accent-dark text-white font-heading tracking-widest text-sm rounded-lg shadow-lg shadow-accent/20"
                  onClick={handleConfirm}
                >
                  {isFull ? "JOIN WAITLIST" : "CONFIRM BOOKING"}
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* Success State */
          <div className="p-8 text-center space-y-4 bg-white">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl font-bold text-gray-900 uppercase text-center">
                Booking Confirmed!
              </DialogTitle>
            </DialogHeader>
            <p className="text-gray-500 text-sm">
              You&apos;re booked for <span className="font-semibold text-gray-900">{classItem.name}</span> with{" "}
              <span className="font-semibold text-gray-900">{classItem.trainer}</span>.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 text-left">
              <Clock className="h-5 w-5 text-accent flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-gray-900">{classItem.time}</p>
                <p className="text-xs text-gray-400">{classItem.day} · Studio A</p>
              </div>
            </div>
            <Button
              className="w-full h-12 bg-navy hover:bg-navy-light text-white font-heading tracking-widest text-sm rounded-lg mt-4"
              onClick={handleClose}
            >
              DONE
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
