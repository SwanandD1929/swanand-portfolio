import React from "react";
import { motion } from "motion/react";
import { Cpu, Rocket, Bot, Tv, Film, Mic, Trophy, BookOpen, Layers } from "lucide-react";

export default function AboutMe() {
  const identities = [
    {
      title: "Hardware Innovator",
      desc: "Designing PCB trace schematics, microcontrollers, and logic circuits for standalone systems.",
      icon: Cpu,
    },
    {
      title: "Space-Tech Explorer",
      desc: "Constructing weather satellite ground stations and tracking orbital telemetry arrays.",
      icon: Rocket,
    },
    {
      title: "Robotics Instructor",
      desc: "Teaching hardware workshops, modeling micro-servos, and designing automated drive chassis.",
      icon: Bot,
    },
    {
      title: "Content Creator",
      desc: "Hosting tech podcasts, educational channels, and cinematic journals with 300,000+ views.",
      icon: Tv,
    },
    {
      title: "Movie Reviewer",
      desc: "Analyzing visual structure, lighting scripts, and audio scores of cinematic releases.",
      icon: Film,
    },
    {
      title: "Public Speaker",
      desc: "Anchoring live college events and leading debate panels with clear expression.",
      icon: Mic,
    },
    {
      title: "Hackathon Lead",
      desc: "Collaborating with fast development sprints to engineer localized, network-free map servers.",
      icon: Trophy,
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-black overflow-hidden z-20">
      {/* Standalone Space Grid child overlay to prevent absolute layout overlaps */}
      <div className="subtle-space-grid" />

      {/* Background glow spot */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/5 blur-3xl pointer-events-none z-10" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="glass-pill">
            Profile
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Meet Swanand
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-lg leading-relaxed">
            First-year Computer Science and Engineering student at Dhole Patil College of Engineering, passionate about building the future of hardware and communications.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 liquid-glass rounded-3xl p-6 border border-white/8 flex flex-col justify-between hover:border-violet-500/30 transition-colors duration-300"
          >
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-semibold text-violet-300 uppercase tracking-widest flex items-center gap-1.5 font-mono mb-2">
                  <BookOpen className="w-3.5 h-3.5" /> ACADEMIC FOCUS
                </span>
                <h3 className="text-lg font-semibold text-white font-sans">Computer Science major</h3>
                <p className="text-xs text-white/50 mt-1 font-sans leading-relaxed">
                  Focusing on system architecture, offline-first applications, and networking layers.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-semibold text-violet-300 uppercase tracking-widest flex items-center gap-1.5 font-mono mb-2">
                  <Layers className="w-3.5 h-3.5" /> CORE PHILOSOPHY
                </span>
                <p className="text-xs text-white/50 leading-relaxed font-sans">
                  Bridging abstract code layers with physical circuits. Exploring satellite RF ranges, sensor telemetry arrays, and high-gain antenna calculations.
                </p>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6 text-[9px] font-mono text-white/30 flex justify-between">
              <span>LOC: PUNE, IN</span>
              <span>CSE MAJOR</span>
            </div>
          </motion.div>

          {/* Right Grid Nodes */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {identities.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="liquid-glass rounded-2xl p-5 border border-white/8 hover:border-violet-500/30 transition-all duration-300 relative group flex items-start gap-4"
                >
                  {/* Subtle hover overlay highlight */}
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-600/3 to-indigo-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />

                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors duration-300 z-10">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="z-10">
                    <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-white/40 leading-relaxed mt-1 font-sans">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
