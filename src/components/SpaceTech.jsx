import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Satellite, Radio, Wind, ShieldAlert, Zap, Activity } from "lucide-react";

export default function SpaceTech() {
  const missions = [
    {
      id: "gmrt-cubesat",
      title: "CubeSat Prototype @ GMRT",
      codename: "GMRT-SAT",
      status: "COMPLETED",
      hardware: ["ESP32", "GPS Neo-6M", "MPU6050", "DHT11", "ESP32-CAM"],
      summary: "Designed a high-altitude CubeSat prototype. Deployed sensor arrays to record ambient temperature, humidity, and real-time acceleration during structural parachute descent tests.",
      detail: "Tested parachute landing drag profiles. Streamed flight-deck telemetry over RF and logged backup sensor frames directly to an onboard SD board.",
      icon: Satellite,
      telem: { Temp: "28.4°C", Alt: "142m", Accel: "9.81 m/s²" },
      image: "/images/gmrt-sat.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      id: "env-cubesat",
      title: "CubeSat Environmental Monitoring",
      codename: "NEXGEN-MONITOR",
      status: "NEXT GEN COMPETITION",
      hardware: ["ESP32-S3", "GPS", "BME280", "SD Card Shield"],
      summary: "Next-gen weather monitoring orbital simulator utilizing ESP-NOW peer-to-peer telemetry protocol.",
      detail: "Configured multi-node communication nodes that beam environmental metrics to a central ground station dashboard, logging continuous GPS locations for recovery.",
      icon: Wind,
      telem: { Nodes: "4 active", Signal: "-72dBm", Sync: "100%" },
      image: "/images/nexgen-monitor.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      id: "disaster-cubesat",
      title: "DPCOE Innovista Disaster Management",
      codename: "INNOVISTA-DISASTER",
      status: "INNOVISTA WINNER",
      hardware: ["ESP32", "LoRa SX1278", "Vibration Sensor", "Gas Array"],
      summary: "Disaster warning system mapping hazardous elements in atmospheric layers.",
      detail: "Transmits instant alert frames when structural vibration levels or toxic gas concentrations exceed safe thresholds, enabling autonomous triage mapping.",
      icon: ShieldAlert,
      telem: { Alerts: "0 normal", Range: "4.2KM", Duty: "1.2%" },
      image: "/images/innovista-disaster.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      id: "weather-sat",
      title: "Weather Satellite Reception",
      codename: "METEOR M2-3 RX",
      status: "OPERATIONAL",
      hardware: ["RTL-SDR V4", "DIY V-Dipole", "SDR++", "MeteorGIS"],
      summary: "Constructed an automated satellite ground reception station decoding digital LRPT (Low Resolution Picture Transmission) signals.",
      detail: "Calculated Keplerian satellite passes to automate recording schedules. Successfully decoded raw IQ streams into high-resolution multispectral meteorological images.",
      icon: Satellite,
      telem: { Signal: "LRPT QPSK", Pass: "Meteor M2", Lock: "Carrier" },
      image: "/images/meteor-rx.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      id: "iss-sstv",
      title: "ISS SSTV Reception",
      codename: "ISS-IMAGE-DECODE",
      status: "ACTIVE PASSES",
      hardware: ["Yagi Antenna", "UV-5R Receiver", "Robot36 Decode"],
      summary: "Interception of Slow Scan Television (SSTV) image passes sent directly from the International Space Station.",
      detail: "Decoded PD120 analog signals containing astronaut crew mission artwork during ISS amateur radio operational windows.",
      icon: Activity,
      telem: { Mode: "PD120", Decode: "Success", Signal: "Analog FM" },
      image: "/images/iss-decode.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      id: "ham-radio",
      title: "HAM Radio Comms @ Bopdev Ghat",
      codename: "BOPDEV-HAM-NODE",
      status: "FIELD OP",
      hardware: ["VHF Transceiver", "Custom Whip Antenna", "Battery Bank"],
      summary: "Conducted high-altitude VHF line-of-sight simplex communication contacts from Bopdev Ghat, Pune.",
      detail: "Logged communication grids across multiple geographical grid locations, verifying RF signal propagation characteristics under varying weather conditions.",
      icon: Radio,
      telem: { Grids: "5 logged", "S-Meter": "S9+", Power: "5 Watts" },
      image: "/images/bopdev-ham.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
    {
      id: "yagi-antenna",
      title: "Yagi Antenna Design",
      codename: "YAGI-VHF-UHF",
      status: "FABRICATED",
      hardware: ["Aluminum Rods", "Boom Tube", "Gamma Match Tuning"],
      summary: "Calculated, simulated, and hand-built a high-gain dual-band Yagi-Uda antenna for satellite tracking.",
      detail: "Designed the antenna using basic NEC simulations. Optimised front-to-back ratios and gamma matches for maximum directional satellite downlink signal reception.",
      icon: Zap,
      telem: { Elements: "7 VHF/UHF", VSWR: "1.2:1", Gain: "9.5 dBi" },
      image: "/images/yagi-vhf-uhf.jpg", // <--- EDIT IMAGE DIRECTORY PATH HERE
    },
  ];

  const [activeTab, setActiveTab] = useState("gmrt-cubesat");
  const selectedMission = missions.find((m) => m.id === activeTab);

  return (
    <section id="space-tech" className="relative py-24 bg-[#030307] border-y border-white/5 overflow-hidden z-20">
      {/* Standalone Space Grid overlay */}
      <div className="subtle-space-grid" />

      {/* Background glow Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 w-[700px] h-[700px] bg-violet-600/5 blur-3xl rounded-full" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="glass-pill">
            Space-Tech
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Radio & Space Systems
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-lg leading-relaxed">
            Hands-on hardware research spanning CubeSat prototyping, directional Yagi antenna design, and active orbital satellite weather receiver stations.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: List Selection */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[10px] font-semibold text-white/40 uppercase tracking-widest block font-mono px-2">
              SELECT_MISSION
            </span>
            <div className="liquid-glass rounded-2xl p-2.5 border border-white/8 flex flex-col gap-1">
              {missions.map((m) => {
                const IconComp = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveTab(m.id)}
                    className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-xs transition-all duration-300 font-sans tracking-wide ${
                      activeTab === m.id
                        ? "bg-white text-black font-semibold shadow-md"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <IconComp className={`w-4 h-4 ${activeTab === m.id ? "text-black" : "text-violet-400"}`} />
                    <div className="truncate flex-1">
                      <div className="text-[11px] uppercase font-bold">{m.codename}</div>
                      <div className="text-[9px] opacity-70 truncate font-sans">{m.title}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right panel: Details Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {selectedMission && (
                <motion.div
                  key={selectedMission.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass rounded-3xl border border-white/8 p-6 md:p-8 glow-border-subtle"
                >
                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6 font-mono text-[9px] text-white/40">
                    <span>CODENAME // {selectedMission.codename}</span>
                    <span className="text-violet-400 font-bold uppercase tracking-wider">{selectedMission.status}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-serif text-white font-semibold mb-6">
                    {selectedMission.title}
                  </h3>

                  {/* Real Image Showcase Container loading from mapped array path */}
                  <div className="mt-4 aspect-video w-full rounded-2xl border border-white/8 relative overflow-hidden group z-10 bg-black/40">
                    <img 
                      src={selectedMission.image} 
                      alt={selectedMission.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      onError={(e) => {
                        // Soft elegant fallback if file is not found on disk yet
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <div className="absolute inset-0 hidden flex-col items-center justify-center p-6 bg-gradient-to-tr from-white/2 via-white/1 to-transparent">
                      <svg className="w-8 h-8 text-white/20 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-sans text-[10px] text-white/35 uppercase tracking-widest">[ {selectedMission.codename} IMAGE ]</span>
                      <span className="font-sans text-[8px] text-white/20 mt-1 uppercase">Save asset at: {selectedMission.image}</span>
                    </div>
                  </div>

                  <p className="mt-6 text-sm text-white/70 leading-relaxed font-sans">
                    {selectedMission.summary}
                  </p>
                  <p className="mt-3 text-xs text-white/50 leading-relaxed font-sans">
                    {selectedMission.detail}
                  </p>

                  <div className="mt-6 border-t border-white/5 pt-6">
                    <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block mb-2">
                      PERIPHERAL MODULES
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMission.hardware.map((hw) => (
                        <span
                          key={hw}
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[9px] font-mono text-white/80"
                        >
                          {hw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/5 pt-6">
                    <span className="text-[9px] font-mono text-violet-400 uppercase tracking-widest block mb-3">
                      SYSTEM METRICS FEED
                    </span>
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(selectedMission.telem).map(([key, val]) => (
                        <div key={key} className="bg-black/20 border border-white/5 p-3 rounded-2xl font-mono text-center">
                          <div className="text-[9px] text-white/30 uppercase">{key}</div>
                          <div className="text-xs md:text-sm text-white font-bold mt-1 tracking-wider">{val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
