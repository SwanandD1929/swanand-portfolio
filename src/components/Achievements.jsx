import React from "react";
import { motion } from "motion/react";
import { Play, Users, Award, Disc, Mic, Target } from "lucide-react";

export default function Achievements() {
  const stats = [
    {
      metric: "700+",
      label: "Subscribers",
      desc: "Tech tutorials, guides, and storytelling channels on YouTube.",
      icon: Users,
    },
    {
      metric: "300,000+",
      label: "Views Logged",
      desc: "Cumulative viewership reach across video guides.",
      icon: Play,
    },
    {
      metric: "1st Winner",
      label: "Traditional Day Skit",
      desc: "Awarded first place dramatic performance during Kshitij 2026.",
      icon: Award,
    },
  ];

  const highlights = [
    {
      title: "FE Leadership Panel",
      desc: "Acting coordinator for First Year engineering classroom initiatives, representing student queries.",
      icon: Target,
    },
    {
      title: "DJ Night Anchoring",
      desc: "Live main-stage master of ceremonies for college gathering, managing timeline schedules.",
      icon: Disc,
    },
    {
      title: "Debate & Drama Nodes",
      desc: "Active participation in college debates and street drama productions, sharpening persuasive expression.",
      icon: Mic,
    },
    {
      title: "Event Management Team",
      desc: "Collaborative organizer for inter-collegiate tech-fests, managing logistics and coordination.",
      icon: Award,
    },
  ];

  return (
    <section id="achievements" className="relative py-24 bg-[#030307] border-y border-white/5 overflow-hidden z-20">
      {/* Standalone Space Grid child overlay to prevent absolute layout overlaps */}
      <div className="subtle-space-grid" />

      {/* Background glow flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 w-[500px] h-[500px] bg-violet-600/5 blur-3xl rounded-full" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="glass-pill">
            Metrics
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Impact & Extracurriculars
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-lg leading-relaxed">
            Honing communication and leadership skills through digital media, stage events, and college leadership roles.
          </p>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((st, idx) => {
            const IconComp = st.icon;
            return (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="liquid-glass rounded-3xl p-6 border border-white/8 relative group overflow-hidden flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors duration-300">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-serif drop-shadow-[0_2px_10px_rgba(255,255,255,0.05)]">
                    {st.metric}
                  </h3>
                  <div className="text-xs font-semibold text-white/80 mt-1 font-sans">
                    {st.label}
                  </div>
                  <p className="text-xs text-white/40 leading-normal mt-3 font-sans">
                    {st.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Secondary highlights grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highlights.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ scale: 1.01 }}
                className="liquid-glass rounded-2xl p-5 border border-white/8 hover:border-violet-500/15 transition-all duration-300 flex items-start gap-4"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <IconComp className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-white/40 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
