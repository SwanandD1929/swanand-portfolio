import React from "react";
import { motion } from "motion/react";
import { Film, Play, Tv, Sparkles } from "lucide-react";

export default function ContentCreator() {
  const creativeNodes = [
    {
      title: "Cinema Review Columns",
      tag: "Analysis",
      desc: "Analyzing scene compositions, lighting grids, and editing rhythms of complex directors.",
      icon: Film,
      action: "Read Reviews",
    },
    {
      title: "Tech Innovation Tutorials",
      tag: "Hardware",
      desc: "Producing visual walkthrough guides demonstrating breadboard circuits and weather satellite reception.",
      icon: Tv,
      action: "Watch Tutorials",
    },
    {
      title: "Cinematic Shorts",
      tag: "Editing",
      desc: "Drafting high-impact narrative scripts and video overlays designed for fast digital engagement.",
      icon: Play,
      action: "View Shorts",
    },
    {
      title: "Audio & Anchoring",
      tag: "Public speaking",
      desc: "Hosting live event shows, guiding stage dialogue panels, and producing voiceover recordings.",
      icon: Sparkles,
      action: "Listen to Logs",
    },
  ];

  return (
    <section id="creative" className="relative py-24 bg-black overflow-hidden z-20">
      {/* Standalone Space Grid child overlay to prevent absolute layout overlaps */}
      <div className="subtle-space-grid" />

      {/* Background glow flares */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none z-10" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="glass-pill">
            Creative
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Storytelling & Content
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-lg leading-relaxed">
            Exploring the intersection of technology tutorials and narrative cinematography across visual and audio channels.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Large Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 liquid-glass rounded-3xl p-6 border border-white/8 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-video rounded-2xl bg-gradient-to-tr from-violet-950/40 to-indigo-950/20 border border-white/5 mb-6 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-violet-600/20 border border-violet-400/30 flex items-center justify-center group-hover:scale-105 group-hover:bg-violet-600/40 transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-serif text-white font-semibold">
                Bridging Storytelling & Hardware
              </h3>
              <p className="text-xs text-white/40 leading-relaxed mt-2 font-sans">
                Explaining complex engineering workflows — like building weather antennas or programming telemetry loops — in high-quality cinematic journals that are easily digestable.
              </p>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center font-mono text-[9px] text-white/30">
              <span>NARRATIVE NODE</span>
              <span>YT // @SWANAND_CREATES</span>
            </div>
          </motion.div>

          {/* Right panel: Grid cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {creativeNodes.map((node, idx) => {
              const IconComp = node.icon;
              return (
                <motion.div
                  key={node.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="liquid-glass rounded-2xl p-5 border border-white/8 hover:border-violet-500/20 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors duration-300">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-[8px] text-white/35 uppercase tracking-wider">{node.tag}</span>
                    </div>

                    <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                      {node.title}
                    </h4>
                    <p className="text-xs text-white/40 leading-relaxed mt-2 font-sans">
                      {node.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-violet-400 group-hover:text-white transition-colors cursor-pointer">
                    <span>{node.action}</span>
                    <span className="text-xs font-sans">→</span>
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
