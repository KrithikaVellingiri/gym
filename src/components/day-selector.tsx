"use client";

import { weekDays } from "@/lib/data";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DaySelectorProps {
  selectedDay: string;
  onSelect: (day: string) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function DaySelector(_props: DaySelectorProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Month label */}
      <div className="flex-1">
        <h2 className="font-heading text-xl font-bold uppercase text-navy tracking-wide">
          September 2024
        </h2>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 rounded-lg border border-gray-200 hover:border-accent hover:text-accent transition-colors">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button className="p-2 rounded-lg border border-gray-200 hover:border-accent hover:text-accent transition-colors">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function DayPills({
  selectedDay,
  onSelect,
}: DaySelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {weekDays.map((day) => (
        <button
          key={day.short}
          onClick={() => onSelect(day.short)}
          className={`flex flex-col items-center min-w-[72px] py-3 px-4 rounded-xl transition-all duration-200 ${
            selectedDay === day.short
              ? "bg-accent text-white shadow-lg"
              : "bg-white text-gray-500 border border-gray-200 hover:border-accent"
          }`}
        >
          <span className="text-[10px] font-bold tracking-widest uppercase">
            {day.short}
          </span>
          <span className="text-xl font-bold mt-1">{day.date}</span>
        </button>
      ))}
    </div>
  );
}
