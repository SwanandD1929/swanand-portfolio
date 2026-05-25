import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Eye, Radio, Satellite, Shield, Cpu, Calendar, Image } from "lucide-react";

export default function Gallery() {
  const galleryItems = [
    {
      id: 1,
      title: "CubeSat Structural Parachute Test",
      category: "CUBESAT",
      date: "FEB 2026",
      desc: "Logging structural parachute drag landing profiles and logging sensors during drop tests.",
      icon: Satellite,
      bg: "from-violet-950/40 to-black",
      meta: "Parachute Deployment System",
    },
    {
      id: 2,
      title: "GMRT Observatory visit",
      category: "FIELD_TRIP",
      date: "MAR 2026",
      desc: "Exploring cryogenic low-noise amplifiers and high-gain dish feed feeds at Pune.",
      icon: Radio,
      bg: "from-indigo-950/40 to-black",
      meta: "Parabolic Antennas",
    },
    {
      id: 3,
      title: "V-Dipole Antenna Reception Rig",
      category: "COMMUNICATIONS",
      date: "JAN 2026",
      desc: "Calibrating dipole elements for real-time digital METEOR weather satellite signals.",
      icon: Radio,
      bg: "from-blue-950/40 to-black",
      meta: "LRPT Ground Station",
    },
    {
      id: 4,
      title: "Hackathon Dev Sprint Node",
      category: "HACKATHONS",
      date: "APR 2026",
      desc: "Collaborative developer sprint building decentralized localized mesh routing networks.",
      icon: Image,
      bg: "from-purple-950/40 to-black",
      meta: "SIH Development Sprint",
    },
    {
      id: 5,
      title: "Robotics Internship Chassis",
      category: "ROBOTICS",
      date: "MAY 2026",
      desc: "Prototyping obstacle-avoidance actuators and configuring servo drive loops.",
      icon: Cpu,
      bg: "from-pink-950/40 to-black",
      meta: "Training Chassis",
    },
    {
      id: 6,
      title: "Smart Door Lock Integration",
      category: "EMBEDDED",
      date: "MAR 2026",
      desc: "Fabricating standalone solenoid driver locks and biometric RFID interfaces.",
      icon: Shield,
      bg: "from-teal-950/40 to-black",
      meta: "RFID deadbolt design",
    },
    {
      id: 7,
      title: "ISS PD120 Image Signal Capture",
      category: "COMMUNICATIONS",
      date: "DEC 2025",
      desc: "Decoding analog VHF FM audio passes into digital image frames via Yagi antennas.",
      icon: Satellite,
      bg: "from-violet-950/40 to-indigo-950/20",
      meta: "SSTV satellite decode",
    },
    {
      id: 8,
      title: "Main Stage Anchoring",
      category: "LEADERSHIP",
      date: "FEB 2026",
      desc: "Guiding crowd streams and anchoring event schedules during college fests.",
      icon: Image,
      bg: "from-red-950/45 to-black",
      meta: "Anchoring logistics",
    },
    {
      id: 9,
      title: "Yagi Antenna Gamma Match Tuning",
      category: "COMMUNICATIONS",
      date: "JAN 2026",
      desc: "Tuning directional elements for maximum directional L-band satellite downlink signals.",
      icon: Radio,
      bg: "from-cyan-950/40 to-black",
      meta: "Calculated gamma match",
    },
  ];

  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section id="gallery" className="relative py-24 bg-black overflow-hidden border-t border-white/5 z-20">
      {/* Standalone Space Grid child overlay to prevent absolute layout overlaps */}
      <div className="subtle-space-grid" />

      {/* Background glow flares */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none z-10" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="glass-pill">
            Gallery
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Visual Records
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-lg leading-relaxed">
            Snapshots and designs capturing highlights from CubeSat launches, telescope field trips, and hands-on coding fests.
          </p>
        </div>

        {/* Image Records Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -4 }}
                onClick={() => setLightboxItem(item)}
                className="liquid-glass rounded-3xl p-5 border border-white/8 hover:border-violet-500/20 transition-all duration-300 relative group cursor-pointer flex flex-col justify-between aspect-square"
              >
                <div className="flex justify-between items-center relative z-10 font-mono text-[9px]">
                  <span className="px-2.5 py-0.5 rounded bg-white/5 text-violet-300 border border-white/5 uppercase">
                    {item.category}
                  </span>
                  <span className="text-white/40 flex items-center gap-1 font-sans">
                    <Calendar className="w-3.5 h-3.5" /> {item.date}
                  </span>
                </div>

                <div className={`my-4 flex-1 rounded-2xl bg-gradient-to-br ${item.bg} border border-white/5 flex flex-col items-center justify-center p-4 transition-all duration-300`}>
                  <IconComp className="w-8 h-8 text-violet-400 group-hover:text-white transition-colors duration-300 mb-2" />
                  <span className="text-[10px] text-white/40 font-sans tracking-wide text-center">
                    {item.meta}
                  </span>
                </div>

                <div className="relative z-10 flex justify-between items-end mt-2">
                  <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                    {item.title}
                  </h4>
                  <div className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {lightboxItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setLightboxItem(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="liquid-glass border border-white/10 rounded-3xl p-6 md:p-8 max-w-xl w-full relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setLightboxItem(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className={`mt-8 aspect-video rounded-2xl bg-gradient-to-br ${lightboxItem.bg} border border-white/5 flex flex-col items-center justify-center p-6`}>
                  <lightboxItem.icon className="w-10 h-10 text-violet-400 mb-3 animate-pulse" />
                  <span className="text-xs text-white/40 font-sans tracking-widest">{lightboxItem.meta}</span>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20 text-[8px] font-mono uppercase tracking-wider">
                      {lightboxItem.category}
                    </span>
                    <span className="text-[10px] text-white/40 font-mono">{lightboxItem.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{lightboxItem.title}</h3>
                  <p className="text-xs md:text-sm text-white/50 leading-relaxed font-sans">{lightboxItem.desc}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
