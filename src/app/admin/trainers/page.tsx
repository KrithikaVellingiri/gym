"use client";

import Image from "next/image";
import { trainers } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Mail, Calendar } from "lucide-react";

export default function AdminTrainersPage() {
  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Manage Trainers</h1>
          <p className="text-gray-500 text-sm mt-1">Your performance coaching roster and scheduling.</p>
        </div>
        <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-xs tracking-widest h-10 rounded-lg shadow-md shadow-accent/20">
          <UserPlus className="h-4 w-4 mr-2" /> Add New Trainer
        </Button>
      </div>

      {/* Trainer Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 group">
            <div className="relative h-48 overflow-hidden">
              <Image src={trainer.image} alt={trainer.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-3">
                <Badge className="bg-accent text-white text-[9px] tracking-widest">{trainer.role}</Badge>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-heading text-base font-bold text-navy">{trainer.name}</h3>
              <p className="text-accent text-[10px] font-bold tracking-widest uppercase mt-0.5">{trainer.specialization}</p>
              <p className="text-gray-400 text-xs mt-2 line-clamp-2">{trainer.bio}</p>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                <Badge className="bg-gray-50 text-gray-600 text-[10px]">{trainer.experience}</Badge>
                <Badge className="bg-blue-50 text-blue-600 text-[10px]">{trainer.category}</Badge>
              </div>
              <div className="flex gap-2 mt-3">
                <Button variant="outline" size="sm" className="flex-1 text-xs h-8 rounded-lg">
                  <Mail className="h-3 w-3 mr-1" /> Contact
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs h-8 rounded-lg">
                  <Calendar className="h-3 w-3 mr-1" /> Schedule
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
