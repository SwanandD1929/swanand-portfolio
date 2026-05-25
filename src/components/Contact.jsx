import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, Github, Linkedin, Youtube, Mail, Loader2 } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", msg: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1200);
  };

  const socials = [
    {
      name: "GitHub",
      url: "https://github.com/SwanandD1929",
      icon: Github,
      color: "hover:border-violet-500/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/swanand-dindore-a29151376/",
      icon: Linkedin,
      color: "hover:border-indigo-500/30 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
    },
    {
      name: "YouTube",
      url: "http://www.youtube.com/@SwanandsCreativity",
      icon: Youtube,
      color: "hover:border-pink-500/30 hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    },
    {
      name: "Email",
      url: "mailto:swanand@example.com",
      icon: Mail,
      color: "hover:border-teal-500/30 hover:shadow-[0_0_20px_rgba(20,184,166,0.15)]",
    },
  ];

  return (
    <section id="contact" className="relative py-24 bg-[#030307] border-t border-white/5 overflow-hidden z-20">
      {/* Standalone Space Grid child overlay to prevent absolute overlaps */}
      <div className="subtle-space-grid" />

      {/* Background glow flare */}
      <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 pointer-events-none z-10 w-[600px] h-[400px] bg-violet-600/5 blur-3xl rounded-full" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="glass-pill">
            Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-4">
            Get in touch
          </h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-sans max-w-sm mx-auto leading-relaxed">
            Have a project in mind or want to collaborate? Send a message and let's coordinate.
          </p>
        </div>

        {/* Double Column Control Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Modern Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 liquid-glass rounded-3xl p-6 md:p-8 border border-white/8 glow-border-subtle"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] text-white/40 uppercase tracking-wider font-semibold font-sans">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter name"
                    className="w-full bg-black/30 border border-white/5 focus:border-violet-500/40 p-3 rounded-xl text-xs text-white outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[10px] text-white/40 uppercase tracking-wider font-semibold font-sans">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter email"
                    className="w-full bg-black/30 border border-white/5 focus:border-violet-500/40 p-3 rounded-xl text-xs text-white outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] text-white/40 uppercase tracking-wider font-semibold font-sans">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.msg}
                  onChange={(e) => setForm({ ...form, msg: e.target.value })}
                  placeholder="Enter message"
                  className="w-full bg-black/30 border border-white/5 focus:border-violet-500/40 p-3 rounded-xl text-xs text-white outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:scale-[1.01] transition-transform flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> SENDING...
                  </>
                ) : status === "success" ? (
                  "SENT SUCCESSFULLY"
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> SEND MESSAGE
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right panel: Social Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-4 flex-1">
              {socials.map((soc) => {
                const IconComp = soc.icon;
                return (
                  <motion.a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    className={`liquid-glass rounded-3xl p-5 border border-white/8 ${soc.color} transition-all duration-300 flex flex-col justify-between group overflow-hidden`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-violet-400 group-hover:text-white transition-colors duration-300">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors font-sans">
                        {soc.name}
                      </h4>
                      <span className="text-[9px] font-sans text-violet-400 mt-1 block font-mono">
                        Connect →
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Minimal Footer */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between font-sans text-[10px] text-white/30 gap-4">
          <div>Swanand © 2026. All rights reserved.</div>
          <div>LOC // PUNE, INDIA</div>
        </div>

      </div>
    </section>
  );
}
