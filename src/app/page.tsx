"use client";

import { motion } from "framer-motion";
import { 
  Phone, 
  Calendar, 
  ArrowRight, 
  Star 
} from "lucide-react";
import { Services } from "@/components/sections/Services";
import { Thrilling } from "@/components/sections/Thrilling";
import { Stats } from "@/components/sections/Stats";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-paper">
      {/* Cinematic Hero - General Travel Focus */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-16 px-8 overflow-hidden">
        {/* COLORED BACKGROUND */}
        <div className="absolute inset-0 z-0 pointer-events-none">
           <img 
             src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop" 
             className="w-full h-full object-cover opacity-25"
             alt="Luxury Travel Backdrop"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-transparent to-paper" />
        </div>

        <div className="relative z-10 text-center max-w-5xl w-full">
          {/* Trust Badge */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-stone-100 overflow-hidden shadow-md">
                  <img src={`https://i.pravatar.cc/100?u=${i + 70}`} alt="User" />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 ml-2 px-4 py-1.5 rounded-full bg-white border border-stone-200 shadow-sm">
              <Star className="w-3 h-3 text-earth-800 fill-earth-800" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-earth-900">
                1,200+ Discerning Travelers
              </span>
            </div>
          </div>

          <p className="uppercase text-earth-900 font-bold mb-6 text-[10px] tracking-[0.4em] opacity-70">
            Aura: Curated Global Journeys
          </p>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-12 relative leading-[0.9] tracking-tighter text-earth-900 font-serif font-black">
             The Essence of <br />
             <span className="italic font-light text-earth-600">Pure Travel</span>
          </h1>

          <p className="text-stone-600 text-base md:text-xl max-w-2xl mx-auto mb-16 md:mb-20 leading-relaxed font-light px-4">
            We plan, guide and deliver unforgettable travel experiences that linger in the memory long after you return home. From serene escapes to soulful adventures.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6 md:px-0">
             <button className="w-full sm:w-auto bg-earth-900 text-white px-8 md:px-10 py-4 md:py-5 rounded-full flex items-center justify-center gap-3 font-bold shadow-xl hover:bg-black transition-all group text-sm md:text-base">
               Plan Your Journey
               <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
             </button>
             
             <button className="w-full sm:w-auto bg-white text-earth-900 border border-stone-200 px-8 md:px-10 py-4 md:py-5 rounded-full flex items-center justify-center gap-3 font-bold shadow-md hover:bg-stone-50 transition-all text-sm md:text-base">
               <Calendar className="w-4 h-4 md:w-5 md:h-5 text-earth-600" />
               Free Estimate
             </button>
             
             <button className="w-full sm:w-auto bg-clay text-white px-8 py-4 md:py-5 rounded-full flex items-center justify-center gap-3 font-bold shadow-lg hover:bg-clay/90 transition-all text-sm md:text-base">
               <Phone className="w-4 h-4 md:w-5 md:h-5" />
               Call Now
             </button>
          </div>
        </div>
      </section>

      <div className="bg-aura-base">
        <div id="stats">
          <Stats />
        </div>
        <div id="destinations">
          <Services />
        </div>
        <div id="experiences">
          <Thrilling />
        </div>
        <div id="faq">
          <FAQ />
        </div>
      </div>
    </div>
  );
}
