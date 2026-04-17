"use client";

import Image from "next/image";
import { ClassItem } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

interface ClassCardProps {
  classItem: ClassItem;
  onBook?: (classItem: ClassItem) => void;
}

export default function ClassCard({ classItem, onBook }: ClassCardProps) {
  const isFull = classItem.spotsLeft === 0;
  const isLow = classItem.spotsLeft > 0 && classItem.spotsLeft <= 5;

  const spotsLabel = isFull
    ? "WAITLIST ONLY"
    : `${classItem.spotsLeft} SPOTS LEFT`;
  const spotsColor = isFull
    ? "text-gray-400"
    : isLow
    ? "text-accent"
    : "text-green-600";

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group border border-gray-100">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={classItem.image}
          alt={classItem.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`${classItem.categoryColor} text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg`}
          >
            {classItem.category}
          </span>
        </div>
        {/* Class name */}
        <h3 className="absolute bottom-4 left-4 font-heading text-white text-xl font-bold drop-shadow-lg">
          {classItem.name}
        </h3>
      </div>

      {/* Info */}
      <div className="p-5 space-y-4">
        {/* Time */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Clock className="h-4 w-4 text-accent" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                TIME
              </span>
              <p className="text-sm font-semibold text-navy">{classItem.time}</p>
            </div>
          </div>
          <span className={`text-[10px] font-bold tracking-widest uppercase ${spotsColor}`}>
            {spotsLabel}
          </span>
        </div>

        {/* Trainer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-gray-100">
              <Image
                src={classItem.trainerImage}
                alt={classItem.trainer}
                width={36}
                height={36}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                TRAINER
              </span>
              <p className="text-sm font-semibold text-navy">{classItem.trainer}</p>
            </div>
          </div>
          {isFull ? (
            <Button
              variant="outline"
              size="sm"
              className="text-xs font-heading tracking-widest border-accent text-accent hover:bg-accent hover:text-white rounded-lg transition-all duration-300"
              onClick={() => onBook?.(classItem)}
            >
              WAITLIST
            </Button>
          ) : (
            <Button
              size="sm"
              className="bg-accent hover:bg-accent-dark text-white text-xs font-heading tracking-widest rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
              onClick={() => onBook?.(classItem)}
            >
              BOOK NOW
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
