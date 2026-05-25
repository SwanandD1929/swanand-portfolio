import React from "react";
import HlsVideoBg from "./components/HlsVideoBg";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import SpaceTech from "./components/SpaceTech";
import EmbeddedIot from "./components/EmbeddedIot";
import SoftwareHackathons from "./components/SoftwareHackathons";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-violet-500/30 selection:text-white antialiased overflow-x-hidden">
      {/* 1. Global Fullscreen Video Background */}
      <HlsVideoBg />

      {/* 2. Floating Holographic Navigation Bar */}
      <Navbar />

      {/* 3. Main Dashboard Panels */}
      <main className="relative z-10 w-full">
        {/* Cinematic landing deck */}
        <Hero />

        {/* Dossier database */}
        <AboutMe />

        {/* Space telemetry communication deck */}
        <SpaceTech />

        {/* Integrated hardware schematics */}
        <EmbeddedIot />

        {/* Hackathon repositories deck */}
        <SoftwareHackathons />

        {/* Robotics internship progress roadmap */}
        <Experience />

        {/* Statistical counter displays */}
        <Achievements />

        {/* Image records grid */}
        <Gallery />

        {/* Secure transmitter shell */}
        <Contact />
      </main>
    </div>
  );
}
