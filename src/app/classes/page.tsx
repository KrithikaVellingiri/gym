"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FilterChips from "@/components/filter-chips";
import ClassCard from "@/components/class-card";
import BookingModal from "@/components/booking-modal";
import DaySelector, { DayPills } from "@/components/day-selector";
import { classes, classCategories, heroImages, ClassItem } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export default function ClassesPage() {
  const [selectedDay, setSelectedDay] = useState("TUE");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedCategory, setSelectedCategory] = useState("All Sessions");
  const [bookingClass, setBookingClass] = useState<ClassItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredClasses = classes.filter((c) => c.day === selectedDay);

  const handleBook = (cls: ClassItem) => {
    setBookingClass(cls);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-navy py-20 sm:py-28 overflow-hidden">
        <Image
          src={heroImages.classes}
          alt="Training classes"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
        <div className="relative max-w-7xl mx-auto section-padding">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <h1 className="heading-xl text-white">
                MASTER YOUR
                <br />
                <span className="text-accent italic">KINETIC </span>POTENTIAL.
              </h1>
              <p className="text-white/60 text-base sm:text-lg max-w-xl mt-6 leading-relaxed">
                The elite schedule designed for high-performance athletes.
                Precision-engineered training sessions.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-xl px-5 py-3.5 border border-white/10">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-accent/40 border-2 border-navy flex items-center justify-center"
                  >
                    <span className="text-white text-[10px] font-bold">{String.fromCharCode(64 + i)}</span>
                  </div>
                ))}
              </div>
              <span className="text-white text-sm font-medium">
                +1.2k Athletes Active Today
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-14 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          <DaySelector selectedDay={selectedDay} onSelect={setSelectedDay} />
          <div className="mt-6 mb-8">
            <DayPills selectedDay={selectedDay} onSelect={setSelectedDay} />
          </div>
          <div className="mb-10">
            <FilterChips categories={classCategories} onSelect={setSelectedCategory} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((cls) => (
              <ClassCard key={cls.id} classItem={cls} onBook={handleBook} />
            ))}

            <div className="bg-navy rounded-xl p-8 flex flex-col justify-center text-white shadow-lg">
              <Zap className="h-8 w-8 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold uppercase">
                PERSONAL<br />COACHING
              </h3>
              <p className="text-white/60 text-sm mt-3 leading-relaxed">
                Tailored kinetic programming, designed exclusively for your anatomical requirements.
              </p>
              <Button variant="outline" className="mt-6 border-white/30 text-black hover:bg-white/10 font-heading tracking-widest text-sm rounded-lg">
                RESERVE 1-ON-1
              </Button>
            </div>
          </div>

          {filteredClasses.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No classes scheduled for {selectedDay}. Try another day.</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal classItem={bookingClass} open={modalOpen} onOpenChange={setModalOpen} />

      <Footer />
    </div>
  );
}
