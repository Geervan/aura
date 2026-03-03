"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const destinations = [
  {
    title: "London",
    country: "United Kingdom",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "New York City",
    country: "USA",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Bangkok v2",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1546271876-af6caec5fae5?q=80&w=2070&auto=format&fit=crop&cache=1",
  },
  {
    title: "San Francisco v2",
    country: "California",
    image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=2070&auto=format&fit=crop&cache=1",
  },
  {
    title: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop",
  },
  {
    title: "Florence v3",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=2070&auto=format&fit=crop&v=3",
  }
];

export function Services() {
  return (
    <section className="py-20 md:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="uppercase tracking-[0.4em] text-earth-700 font-bold mb-6 text-xs"
           >
             The Global Collection
           </motion.p>
           <motion.h2 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-5xl md:text-8xl font-serif mb-8 leading-[0.9]"
           >
             Featured <span className="italic">Destinations</span>
           </motion.h2>
           <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="text-stone-500 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
           >
             Expertly curated travel experiences designed to inspire and connect you with the worlds most evocative cities and landscapes.
           </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {destinations.map((dest, i) => (
             <motion.div 
               key={dest.title}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1, duration: 0.8 }}
               className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg"
             >
                <img 
                  src={dest.image} 
                  alt={dest.title}
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
                />
                
                {/* Improved Overlay for Readability - Darker gradient bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
                
                {/* Content Overlay */}
                <div className="absolute bottom-8 left-0 w-full px-8 flex items-end justify-between z-10">
                   <div className="flex flex-col">
                      <p className="text-white/70 text-[10px] uppercase tracking-widest font-black mb-1 drop-shadow-md">
                        {dest.country}
                      </p>
                      <h3 className="text-white text-3xl font-serif font-black leading-none drop-shadow-lg">
                        {dest.title.replace(/ v\d+$/, "")}
                      </h3>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transition-all group-hover:bg-white group-hover:text-earth-900 shadow-xl">
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
