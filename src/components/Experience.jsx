import React from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const achievements = [
    {
      phase: "01",
      title: "Core Robotics Training",
      role: "SYSTEMS",
      desc: "Practiced basic kinematics modeling, sensor array calibrations, and feedback actuator loop controls.",
    },
    {
      title: "Arduino Instruction Lead",
      role: "TEACHING",
      phase: "02",
      desc: "Designed and taught hands-on Arduino C++ hardware workshops to students, simplifying structural logic and electronics.",
    },
    {
      title: "ZP School Outreach",
      role: "OUTREACH",
      phase: "03",
      desc: "Conducted educational robotics seminars in regional schools, demonstrating active servo steering and sensor models to spark technology curiosity.",
    },
    {
      title: "Fieldwork & Collaboration",
      role: "OPERATIONS",
      phase: "04",
      desc: "Collaborated under strict operational constraints to deploy systems, developing core teamwork, scheduling, and verbal presentation skills.",
    },
  ];

  return (
    <section id="timeline" className="relative py-24 bg-black overflow-hidden z-20">
      {/* Standalone Space Grid child overlay to prevent absolute layout overlaps */}
      <div className="subtle-space-grid" />

      {/* Background glow vector */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 w-[600px] h-[600px] bg-violet-600/5 blur-3xl rounded-full" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="glass-pill">
            Timeline
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Robotics Internship
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-lg leading-relaxed">
            Acquiring practical engineering exposure and honing technical instruction skills at RnT Robotics.
          </p>
        </div>

        {/* Experience Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Summary Pane */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 liquid-glass rounded-3xl p-6 border border-white/8"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-serif text-white font-semibold">
                Robotics Training Intern
              </h3>
              <p className="text-xs text-white/40 leading-relaxed font-sans">
                RnT Robotics
              </p>

              <div className="space-y-2.5 font-sans text-xs text-white/60 pt-2">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-violet-400" />
                  <span>Educational Instructor Role</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-violet-400" />
                  <span>Active Cycle</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-violet-400" />
                  <span>Field Operations</span>
                </div>
              </div>

              <p className="text-xs text-white/40 leading-relaxed pt-2">
                Successfully conducted ZP school tech seminars, configured feedback sensor relays, and led technical workshops.
              </p>
            </div>
          </motion.div>

          {/* Right Timeline track */}
          <div className="lg:col-span-8 relative pl-6 sm:pl-10">
            {/* Minimal vertical line */}
            <div className="absolute top-0 bottom-0 left-[21px] sm:left-[37px] w-[1px] bg-gradient-to-b from-violet-500/30 to-transparent pointer-events-none" />

            <div className="space-y-6">
              {achievements.map((item, idx) => (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  whileHover={{ x: 4 }}
                  className="relative flex gap-4 sm:gap-6 items-start transition-transform duration-300"
                >
                  {/* Glowing Node Point */}
                  <div className="relative z-10 flex-shrink-0 flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#030307] border border-violet-500/25 text-violet-400 font-mono text-xs shadow-[0_0_15px_rgba(139,92,246,0.15)]">
                    {item.phase}
                  </div>

                  {/* Step Card Content */}
                  <div className="liquid-glass rounded-2xl p-5 border border-white/8 flex-1 hover:border-violet-500/20 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <h4 className="text-sm font-semibold text-white font-sans">{item.title}</h4>
                      <span className="text-[8px] font-mono text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/25 uppercase w-fit tracking-wider">
                        {item.role}
                      </span>
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed font-sans">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
