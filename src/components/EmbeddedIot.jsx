import React from "react";
import { motion } from "motion/react";
import { Cpu, Smartphone, Shield, Activity } from "lucide-react";

export default function EmbeddedIot() {
  const hardwareProjects = [
    {
      title: "Smart Door Lock System",
      desc: "RFID and biometric access locks powered by high-speed solenoid drivers and local verification modules.",
      controller: "ESP8266 Module",
      modules: ["RFID-RC522", "Solenoid Deadbolt", "Keypad Matrix"],
      icon: Shield,
      label: "DOOR_LOCK",
      image: "/images/door-lock.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      title: "Smart Irrigation System",
      desc: "Closed-loop agricultural watering nodes, optimizing water consumption based on local soil moisture telemetry.",
      controller: "NodeMCU Controller",
      modules: ["Soil Hydration Probe", "Relay Drivers", "Submersible Pump"],
      icon: Activity,
      label: "IRRIGATION",
      image: "/images/irrigation.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      title: "Arduino Phone UI",
      desc: "Constructing graphics engines, menu buffers, and active text/call features using GSM modules.",
      controller: "Arduino Mega 2560",
      modules: ["TFT Touch Screen 2.4\"", "SIM800L GSM", "LiPo Power Bank"],
      icon: Smartphone,
      label: "PHONE_UI",
      image: "/images/phone-ui.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      title: "Arduino Sonar Radar",
      desc: "Acoustic mapping station calculating physical distance matrices and displaying sonar radar arcs on Processing.",
      controller: "Arduino Nano",
      modules: ["HC-SR04 Sonar", "SG90 Servo Drive", "Processing HUD"],
      icon: Cpu,
      label: "SONAR_RADAR",
      image: "/images/sonar-radar.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
  ];

  return (
    <section id="embedded-iot" className="relative py-24 bg-black overflow-hidden z-20">
      {/* Standalone Space Grid overlay */}
      <div className="subtle-space-grid" />

      {/* Background glow flares */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none z-10" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="glass-pill">
            Hardware
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Embedded & IoT Command
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-lg leading-relaxed">
            Integrating core sensors and analog/digital microcontrollers to bridge logical software loops with physical mechanical actuators.
          </p>
        </div>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hardwareProjects.map((proj, idx) => {
            const IconComp = proj.icon;
            return (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="liquid-glass rounded-3xl p-6 border border-white/8 hover:border-violet-500/30 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Subtle hover reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/2 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl" />

                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors duration-300">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-violet-300 transition-colors font-sans">
                      {proj.title}
                    </h3>
                  </div>

                  {/* Real Image Showcase Container loading from mapped array path */}
                  <div className="my-4 aspect-[2/1] w-full rounded-2xl border border-white/8 relative overflow-hidden group z-10 bg-black/40">
                    <img 
                      src={proj.image} 
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      onError={(e) => {
                        // Soft elegant fallback if file is not found on disk yet
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <div className="absolute inset-0 hidden flex-col items-center justify-center p-3 bg-gradient-to-tr from-white/2 via-white/1 to-transparent">
                      <svg className="w-5 h-5 text-white/20 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-sans text-[8px] text-white/35 uppercase tracking-widest">[ {proj.label} IMAGE ]</span>
                    </div>
                  </div>

                  <p className="text-xs text-white/50 leading-relaxed font-sans mb-6">
                    {proj.desc}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 space-y-3 font-mono text-[9px] z-10">
                  <div className="flex justify-between">
                    <span className="text-white/30 uppercase">CONTROLLER</span>
                    <span className="text-white/80">{proj.controller}</span>
                  </div>
                  <div>
                    <span className="text-white/30 uppercase block mb-1.5">HARDWARE COMPONENTS</span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.modules.map((mod) => (
                        <span
                          key={mod}
                          className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[8px] text-white/70"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
