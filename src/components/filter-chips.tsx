"use client";

import { useState } from "react";

interface FilterChipsProps {
  categories: string[];
  onSelect: (category: string) => void;
  defaultSelected?: string;
}

export default function FilterChips({
  categories,
  onSelect,
  defaultSelected,
}: FilterChipsProps) {
  const [selected, setSelected] = useState(defaultSelected || categories[0]);

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => {
            setSelected(cat);
            onSelect(cat);
          }}
          className={`px-5 py-2 rounded-pill text-sm font-medium transition-all duration-200 ${
            selected === cat
              ? "bg-accent text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-accent hover:text-accent"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
