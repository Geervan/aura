"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Star, Mountain, Heart, Quote } from "lucide-react";

export function Thrilling() {
  const highlights = [
    {
      icon: CheckCircle2,
      label: "Expert Leadership",
      description: "Our guides are seasoned mountaineers with decades of experience."
    },
    {
       icon: Star,
       label: "5-Star Base Camps",
       description: "We provide luxury amenities even in the heart of isolation."
    },
    {
       icon: Mountain,
       label: "Immersive Routes",
       description: "Paths curated for soul-stirring views and solitude."
    }
  ];

  const testimonials = [
    {
      quote: "The journey changed my entire perspective on nature.",
      author: "Elena Rossi",
      role: "Adventure Enthusiast",
      avatar: "https://i.pravatar.cc/150?u=elena"
    },
    {
      quote: "Expertly planned, deeply soulful, and perfectly executed.",
      author: "Marcus Chen",
      role: "Summit Seeker",
      avatar: "https://i.pravatar.cc/150?u=marcus"
    },
    {
      quote: "I found a silence in the mountains I didn't know existed.",
      author: "Sarah Jenkins",
      role: "Slow Traveler",
      avatar: "https://i.pravatar.cc/150?u=sarah"
    }
  ];

  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
        <Heart className="w-[600px] h-[600px] text-clay rotate-12" />
      </div>

      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden shadow-xl relative z-10 group max-w-md mx-auto">
               <img 
                 src="https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop" 
                 alt="Mountaineering"
                 className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-stone-900/10" />
            </div>
            <div className="absolute top-6 -right-6 w-full h-full rounded-[2rem] border-2 border-clay/10 -z-0 pointer-events-none max-w-md mx-auto" />
          </motion.div>

          <div className="flex flex-col gap-8">
            <div>
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="uppercase tracking-[0.2em] text-earth-600 font-bold mb-3 text-[10px]"
              >
                Our Essence
              </motion.p>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-serif mb-6 leading-[0.9] text-earth-900"
              >
                Memorable <br />
                <span className="italic font-light">Experiences</span>
              </motion.h2>
              <p className="text-stone-500 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
                We believe that travel is more than just seeing new places; it’s about feeling new sensations and arriving back home with a soul that’s slightly more refined.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
               {highlights.map((h, i) => (
                 <motion.div 
                   key={h.label}
                   initial={{ opacity: 0, y: 15 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="flex items-start gap-5 border-l-2 border-stone-200 pl-6 hover:border-earth-600 transition-colors group"
                 >
                    <div className="p-2.5 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-all group-hover:-translate-y-1">
                       <h.icon className="w-5 h-5 text-earth-600" />
                    </div>
                    <div>
                       <h3 className="font-serif text-xl md:text-2xl mb-1">{h.label}</h3>
                       <p className="text-stone-500 text-xs md:text-sm leading-relaxed">{h.description}</p>
                    </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>

        {/* Testimonials Grid - Now with Avatars */}
        <div className="pt-20 border-t border-stone-200">
           <div className="text-center mb-16">
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="uppercase tracking-[0.2em] text-earth-600 font-bold mb-3 text-[10px]"
              >
                Voices of Aura
              </motion.p>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-serif text-earth-900"
              >
                Stories Told by <span className="italic">Our Travelers</span>
              </motion.h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.author}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-10 rounded-[2rem] shadow-sm relative group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-stone-100"
                >
                   <Quote className="absolute top-8 right-8 w-10 h-10 text-stone-100 group-hover:text-earth-600/10 transition-colors" />
                   <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-stone-100 shadow-sm">
                         <img src={t.avatar} alt={t.author} className="w-full h-full object-cover transition-all duration-700" />
                      </div>
                      <div>
                        <p className="text-stone-900 font-black uppercase tracking-widest text-[10px]">{t.author}</p>
                        <p className="text-stone-400 text-[10px] mt-0.5">{t.role}</p>
                      </div>
                   </div>
                   <p className="font-serif text-lg md:text-xl italic text-earth-900 leading-snug relative z-10">
                     "{t.quote}"
                   </p>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
}
