"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How do I prepare for a high-altitude trek?",
    answer: "Preparation involves a mix of cardiovascular training, strength exercises, and proper acclimatization. We provide a detailed 12-week training guide for all our summit-level journeys."
  },
  {
    question: "What is included in the premium package?",
    answer: "Our premium packages include expert-led guidance, luxury base camp accommodations, all meals prepared by specialized chefs, and high-end equipment rental."
  },
  {
    question: "Can I customize the itinerary for a private group?",
    answer: "Absolutely. We specialize in bespoke journeys. Our advisors will work with you to tailor the route, pace, and length to your group's specific desires."
  },
  {
    question: "What is your safety protocol during expeditions?",
    answer: "Safety is our absolute priority. Every trek is equipped with satellite communication, comprehensive medical kits, and guides certified in Wilderness First Response (WFR)."
  }
];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-24 bg-transparent relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <p className="text-[30rem] font-serif font-black absolute -top-20 -left-20">FAQ</p>
      </div>

      <div className="max-w-4xl mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="uppercase tracking-[0.4em] text-clay font-bold mb-6 text-xs"
          >
            Inquiries
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-serif mb-8"
          >
            Common <span className="italic">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border-b border-stone-200"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span className="text-xl md:text-2xl font-serif text-earth-900 group-hover:text-clay transition-colors duration-300">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 ml-4">
                  {activeIndex === i ? (
                    <Minus className="w-6 h-6 text-clay" />
                  ) : (
                    <Plus className="w-6 h-6 text-stone-300 group-hover:text-clay" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-stone-500 text-lg leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
