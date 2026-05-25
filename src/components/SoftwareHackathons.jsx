import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Network, Compass, Trophy, Cpu } from "lucide-react";

export default function SoftwareHackathons() {
  const [filter, setFilter] = useState("all");

  const cards = [
    {
      id: "aurex",
      title: "AureX",
      type: "software",
      typeLabel: "SOFTWARE",
      desc: "An intelligent web workspace compiling secure microservices and modern LLM utilities into a clean unified panel.",
      stack: ["React", "Node.js", "Express", "OpenAI API"],
      status: "Active Project",
      icon: Network,
    },
    {
      id: "roamr",
      title: "Roamr",
      type: "software",
      typeLabel: "MOBILE",
      desc: "Real-time geographical social discovery locator, syncing user positions via socket connections and map markers.",
      stack: ["React Native", "Mapbox", "Socket.io", "Firebase"],
      status: "Beta Build",
      icon: Compass,
    },
    {
      id: "sih",
      title: "Smart India Hackathon (SIH)",
      type: "competition",
      typeLabel: "HACKATHON",
      desc: "National tier software hackathon. Developed localized disaster coordinate trackers routing signals over mesh radio networks.",
      stack: ["React", "Python Flask", "P2P Radio"],
      status: "National Entry",
      icon: Trophy,
    },
    {
      id: "dtil",
      title: "DTIL Presentation",
      type: "competition",
      typeLabel: "COMPETITION",
      desc: "Presented smart wireless sensor grids, optimizing path losses and evaluating signal decay parameters.",
      stack: ["Arduino C++", "Zigbee RF", "Data Vis"],
      status: "Finalist Entry",
      icon: Cpu,
    },
    {
      id: "innovista",
      title: "DPCOE Innovista",
      type: "competition",
      typeLabel: "COMPETITION",
      desc: "Developed a CubeSat Disaster Management System designed to map toxic atmospheric layers and vibration metrics.",
      stack: ["ESP-NOW", "LoRa Node", "Telemetry"],
      status: "Winner",
      icon: Trophy,
    },
    {
      id: "nextgen",
      title: "NEXT GEN",
      type: "competition",
      typeLabel: "COMPETITION",
      desc: "Designed a CubeSat Environmental Monitoring System utilizing ESP-NOW peer-to-peer telemetry protocol.",
      stack: ["ESP32-S3", "GPS", "BME280"],
      status: "Selected 1st Round",
      icon: Trophy,
    },
  ];

  const filteredCards = filter === "all" ? cards : cards.filter((c) => c.type === filter);

  return (
    <section id="software" className="relative py-24 bg-[#030307] border-t border-white/5 overflow-hidden z-20">
      {/* Standalone Space Grid overlay */}
      <div className="subtle-space-grid" />

      {/* Background flare */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-900/5 rounded-full blur-3xl pointer-events-none z-10" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="glass-pill">
              Software
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
              Software & Hackathons
            </h2>
            <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-sm leading-relaxed">
              Constructing responsive web applications, and competing in state/national engineering hackathons.
            </p>
          </div>

          {/* Interactive Tab Filters */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/3 border border-white/5 mt-6 md:mt-0 w-fit">
            {["all", "software", "competition"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-semibold tracking-wide uppercase transition-all duration-300 ${
                  filter === tab
                    ? "bg-white text-black font-bold shadow-md"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {tab === "all" ? "All Nodes" : tab === "software" ? "Apps" : "Hackathons"}
              </button>
            ))}
          </div>
        </div>

        {/* Matrix Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCards.map((c) => {
              const IconComp = c.icon;
              return (
                <motion.div
                  layout
                  key={c.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="liquid-glass rounded-3xl p-6 border border-white/8 hover:border-violet-500/30 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="z-10">
                    <div className="flex justify-between items-center mb-6 font-mono text-[9px]">
                      <span className="text-white/40 uppercase tracking-widest">{c.typeLabel}</span>
                      <span className="text-violet-400 font-bold tracking-wide">{c.status}</span>
                    </div>

                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors duration-300">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                        {c.title}
                      </h3>
                    </div>

                    <p className="text-xs text-white/50 leading-relaxed font-sans mb-6">
                      {c.desc}
                    </p>
                  </div>

                  <div className="border-t border-white/5 pt-4 z-10 mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {c.stack.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[8px] font-mono text-white/80"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
