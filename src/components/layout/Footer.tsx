"use client";

import { motion } from "framer-motion";
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube,
  ArrowUpRight,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    explore: ["Destinations", "Experiences", "Our Story", "Safety"],
    legal: ["Terms", "Privacy", "Accessibility", "Cookies"]
  };

  return (
    <footer className="bg-earth-900 pt-20 pb-10 text-stone-400 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 items-start">
          {/* Brand Section */}
          <div className="flex flex-col gap-6">
            <a href="/" className="text-3xl font-serif font-black tracking-tighter text-white">
              AURA<span className="text-clay">.</span>
            </a>
            <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
              Curating evocative travel experiences since 1998.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center hover:bg-white hover:text-earth-900 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections - Flattened */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="flex flex-col gap-6">
              <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em]">{title}</h4>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item}>
                    <a 
                      href="#" 
                      className="group flex items-center gap-1 hover:text-white transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Mailing List Section */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em]">Mailing List</h4>
            <p className="text-stone-500 text-xs leading-relaxed max-w-[200px]">
              Join our community for curated travel inspirations and exclusive updates.
            </p>
            <form className="relative group max-w-[260px]">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-stone-800/30 border border-stone-800 rounded-full px-5 py-3.5 text-[11px] text-white focus:outline-none focus:border-clay/50 transition-all placeholder:text-stone-600"
              />
              <button 
                type="button"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-5 bg-clay text-paper rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-clay/90 transition-all"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-stone-800 text-[11px]">
          <p>© {currentYear} Aura Global. All rights reserved.</p>
          <div className="flex items-center gap-6">
             <span>Inspired by Nature</span>
             <span>Crafted with Soul</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
