"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Successful Treks", value: "300", suffix: "+" },
  { label: "Happy Explorers", value: "12k", suffix: "+" },
  { label: "Peak Summits", value: "45", suffix: "" },
  { label: "Expert Guides", value: "24", suffix: "/7" },
];

export function Stats() {
  return (
    <section className="py-20 relative overflow-hidden bg-transparent border-y border-stone-100">
      {/* Editorial Vertical Rules */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-stone-50 hidden lg:block" />
      <div className="absolute top-0 left-2/4 w-px h-full bg-stone-50 hidden lg:block" />
      <div className="absolute top-0 left-3/4 w-px h-full bg-stone-50 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group flex flex-col items-center lg:items-start lg:pl-10 first:pl-0"
            >
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-5xl md:text-7xl font-serif font-black text-earth-900 leading-none group-hover:text-earth-600 transition-colors duration-700">
                  {stat.value}
                </span>
                <span className="text-2xl font-serif text-earth-300 transition-colors duration-700">
                  {stat.suffix}
                </span>
              </div>
              <div className="h-0.5 w-8 bg-earth-900/10 mb-4 group-hover:w-16 group-hover:bg-earth-600 transition-all duration-700" />
              <p className="text-stone-400 uppercase tracking-[0.4em] text-[10px] font-bold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
