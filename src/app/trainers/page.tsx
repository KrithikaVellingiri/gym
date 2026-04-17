"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FilterChips from "@/components/filter-chips";
import TrainerCard from "@/components/trainer-card";
import { trainers, trainerCategories, heroImages } from "@/lib/data";
import { Users, Target } from "lucide-react";

export default function TrainersPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Specialists");

  const filteredTrainers =
    selectedCategory === "All Specialists"
      ? trainers
      : trainers.filter((t) => t.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-navy py-20 sm:py-28 overflow-hidden">
        <Image
          src={heroImages.trainers}
          alt="Training environment"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
        <div className="relative max-w-7xl mx-auto section-padding">
          <h1 className="heading-xl text-white">
            THE ELITE
            <br />
            <span className="text-accent italic">KINETIC </span>ROSTER
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-xl mt-6 leading-relaxed">
            Work with world-class performance specialists who translate biometric
            data into human potential. No ego, just excellence.
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-14 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          {/* Filter Chips */}
          <div className="mb-10">
            <FilterChips
              categories={trainerCategories}
              onSelect={setSelectedCategory}
            />
          </div>

          {/* Trainer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredTrainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>

          {filteredTrainers.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No trainers in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Features */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Private Suites */}
            <div className="md:col-span-1 relative rounded-xl overflow-hidden aspect-[4/3] group shadow-lg">
              <Image
                src={heroImages.privateSuites}
                alt="Private training suites"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-heading text-white text-2xl font-bold italic uppercase drop-shadow-lg">
                  PRIVATE SUITES AVAILABLE
                </h3>
                <p className="text-white/60 text-sm mt-2">
                  Executive level training environments for focused 1:1
                  performance sessions without distraction.
                </p>
              </div>
            </div>

            {/* Info Cards */}
            <div className="flex flex-col gap-6">
              {/* Group Elite */}
              <div className="bg-accent rounded-xl p-6 flex flex-col items-center justify-center text-center flex-1 shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300">
                <Users className="h-8 w-8 text-white mb-3" />
                <h3 className="font-heading text-white text-lg font-bold uppercase tracking-wider">
                  GROUP ELITE
                </h3>
                <p className="text-white/70 text-xs tracking-widest uppercase mt-1">
                  Small Batch Training
                </p>
              </div>

              {/* Stat */}
              <div className="bg-white rounded-xl p-6 flex flex-col items-center justify-center text-center flex-1 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
                <span className="font-heading text-4xl font-bold text-navy">
                  98%
                </span>
                <p className="text-gray-400 text-xs tracking-widest uppercase mt-2">
                  Goal Achievement Rate
                </p>
              </div>
            </div>

            {/* Extra stat card */}
            <div className="bg-white rounded-xl p-8 flex flex-col justify-center border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
              <Target className="h-8 w-8 text-accent mb-4" />
              <h3 className="font-heading text-xl font-bold text-navy uppercase">
                Precision Coaching
              </h3>
              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                Every program is built around your unique biomechanics,
                injury history, and performance goals. No cookie-cutter templates.
              </p>
              <div className="mt-6 flex items-center gap-8 text-sm">
                <div>
                  <span className="font-heading text-2xl font-bold text-navy">500+</span>
                  <p className="text-gray-400 text-xs uppercase tracking-widest">Athletes Coached</p>
                </div>
                <div>
                  <span className="font-heading text-2xl font-bold text-navy">12</span>
                  <p className="text-gray-400 text-xs uppercase tracking-widest">Specialists</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
