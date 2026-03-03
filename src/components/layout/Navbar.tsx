"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Search, Menu, Globe, Phone, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = [
    { label: "Destinations", href: "#destinations" },
    { label: "Experiences", href: "#experiences" },
    { label: "Our Story", href: "#stats" },
  ];

  return (
    <div className="relative">
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-120%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-6 transition-all duration-500",
          isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-stone-100 py-4" : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-12">
          <a href="/" className="text-2xl font-serif font-black tracking-tighter text-earth-900 group">
            AURA<span className="text-clay group-hover:animate-pulse">.</span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-earth-800/60 hover:text-earth-900 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-clay transition-all group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button className="hidden lg:flex items-center gap-2 text-earth-800 hover:text-earth-900 transition-colors font-medium">
             <Globe className="w-5 h-5 text-earth-600" />
             <span className="text-xs font-black">EN</span>
          </button>
          
          <button className="hidden sm:flex p-2 rounded-full hover:bg-stone-100 transition-colors group">
            <Search className="w-5 h-5 text-earth-800 transition-transform group-hover:scale-110" />
          </button>

          <button className="bg-clay text-paper px-4 md:px-6 py-3 rounded-full font-bold text-xs hover:bg-clay/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-clay/20 flex items-center gap-2 group">
            <Phone className="w-4 h-4 transition-transform group-hover:rotate-12" />
            <span className="hidden md:inline">Call Now</span>
          </button>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-earth-900 relative z-[110]"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[90] bg-white flex flex-col pt-32 px-12"
          >
            <div className="flex flex-col gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="text-4xl font-serif font-black text-earth-900 hover:text-clay transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-20 pt-10 border-t border-stone-100 flex flex-col gap-6"
            >
              <p className="text-stone-400 text-xs uppercase tracking-[0.3em] font-bold">Follow Our Journey</p>
              <div className="flex gap-6">
                <Globe className="w-6 h-6 text-earth-400" />
                <Globe className="w-6 h-6 text-earth-400" />
                <Globe className="w-6 h-6 text-earth-400" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
