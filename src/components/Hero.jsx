import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);

  // Motion values for tracking normalized mouse offsets (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for high-end physics responsiveness
  const springConfig = { damping: 30, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Warp transforms for different depths of the blackhole portal layers
  const portalX = useTransform(smoothX, (v) => v * 40);
  const portalY = useTransform(smoothY, (v) => v * 40);

  const flareY = useTransform(smoothY, (v) => v * 25);

  const textX = useTransform(smoothX, (v) => v * 10);
  const textY = useTransform(smoothY, (v) => v * 10);

  const handleMouseMove = (e) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to center of the viewport
    const x = (e.clientX - rect.left) - width / 2;
    const y = (e.clientY - rect.top) - height / 2;

    // Set normalized values
    mouseX.set(x / (width / 2));
    mouseY.set(y / (height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black select-none z-10"
    >
      {/* 1. Reflect AI Styled Blackhole Portal Background (Mouse Reactive) */}
      <motion.div 
        style={{ x: portalX, y: portalY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
      >
        {/* Soft Indigo Ambient Glow */}
        <div className="portal-ambient-glow" />

        {/* Outer Orbit Trace Ring (Continuous clockwise rotation) */}
        <div className="portal-ring-outer" />

        {/* Inner Orbit Trace Ring (Continuous counter-clockwise rotation) */}
        <div className="portal-ring-inner" />

        {/* The Blackhole Center Core (Continuous core breathing animation) */}
        <div className="portal-core">
          {/* Internal neon ring overlay */}
          <div className="absolute w-[160px] h-[160px] border border-violet-500/20 rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
        </div>
      </motion.div>

      {/* Accretion Disk Horizontal Lens Flare (Slightly less movement to create parallax) */}
      <motion.div 
        style={{ y: flareY }}
        className="absolute inset-x-0 flex items-center justify-center pointer-events-none z-20"
      >
        <div className="portal-horizontal-flare" />
      </motion.div>

      {/* Subtle Starry overlay */}
      <div className="subtle-space-grid z-10" />

      {/* 2. Main Premium Content */}
      <motion.div 
        style={{ x: textX, y: textY }}
        className="relative z-30 max-w-4xl mx-auto text-center px-6 flex flex-col items-center mt-6"
      >
        {/* Sleek Announcement Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="glass-pill mb-6 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
          <span className="text-[10px] tracking-[0.15em] font-semibold text-white/80 uppercase">
            Exploring Space-Tech & Robotics
          </span>
        </motion.div>

        {/* Reflect-Style Serif Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white font-serif leading-[1.12]"
        >
          Think better, build further with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-violet-200 to-indigo-200 drop-shadow-[0_4px_20px_rgba(139,92,246,0.4)]">
            Swanand
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-xs sm:text-sm font-sans tracking-wide text-white/60 flex flex-wrap justify-center gap-x-2.5 gap-y-1"
        >
          <span>Computer Science Student</span>
          <span className="text-white/20">•</span>
          <span>Hardware Innovator</span>
          <span className="text-white/20">•</span>
          <span>Space-Tech Explorer</span>
          <span className="text-white/20">•</span>
          <span>Movie Critic</span>
        </motion.div>

        {/* Premium Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-xs sm:text-sm text-white/40 max-w-xl leading-relaxed font-sans"
        >
          I build CubeSat systems, directional Yagi antennas, embedded controllers, and custom hardware while capturing technology logs and cinema reviews in polished visual journals.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center w-full max-w-xs sm:max-w-none"
        >
          <a
            href="#space-tech"
            className="px-7 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            Explore Projects
          </a>
          <a
            href="#about"
            className="px-7 py-3 rounded-full liquid-glass text-white/95 font-medium text-xs tracking-wider uppercase border border-white/8 hover:border-white/15 hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            My Journey
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-white/70 hover:text-white text-xs tracking-wider uppercase hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            Contact
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-1.5 z-20 pointer-events-none"
      >
        <span className="text-[8px] tracking-[0.15em] font-semibold uppercase">SCROLL</span>
        <div className="w-[1px] h-4 bg-gradient-to-b from-violet-500 to-transparent" />
      </motion.div>
    </section>
  );
}
