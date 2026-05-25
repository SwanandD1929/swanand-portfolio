import React, { useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Youtube, Menu, X, Rocket } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "About", href: "#about" },
    { name: "Space-Tech", href: "#space-tech" },
    { name: "Hardware", href: "#embedded-iot" },
    { name: "Software", href: "#software" },
    { name: "Timeline", href: "#timeline" },
    { name: "Achievements", href: "#achievements" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-5 left-0 right-0 z-50 px-4"
    >
      <div className="max-w-5xl mx-auto liquid-glass rounded-full px-6 py-2.5 border border-white/5 flex items-center justify-between shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
        {/* Left: Branding */}
        <a href="#" className="flex items-center gap-2 group">
          <Rocket className="w-4 h-4 text-violet-400 group-hover:text-white transition-colors duration-300" />
          <span className="font-sans text-xs font-semibold tracking-[0.18em] text-white/90 group-hover:text-white transition-colors uppercase">
            SWANAND
          </span>
        </a>

        {/* Center: Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[10px] font-semibold text-white/60 hover:text-white transition-colors uppercase tracking-[0.12em]"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Right: Quick Links */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="https://github.com/SwanandD1929"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-white/5 text-white/60 hover:text-white transition-colors duration-300"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/swanand-dindore-a29151376/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-white/5 text-white/60 hover:text-white transition-colors duration-300"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href="http://www.youtube.com/@SwanandsCreativity"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-white/5 text-white/60 hover:text-white transition-colors duration-300"
          >
            <Youtube className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-1 rounded-full text-white/70 hover:text-white transition-colors"
        >
          {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mt-2 max-w-5xl mx-auto liquid-glass rounded-2xl p-5 border border-white/5 flex flex-col gap-3 shadow-2xl"
        >
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-xs font-semibold text-white/60 hover:text-white transition-colors uppercase tracking-[0.1em] py-1"
              >
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
