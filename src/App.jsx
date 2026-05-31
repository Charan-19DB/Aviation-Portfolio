import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import TelemetryHUD from "./components/TelemetryHUD";

export default function App() {
  const [crtActive, setCrtActive] = useState(false);

  useEffect(() => {
    const handleCrtToggle = () => setCrtActive((prev) => !prev);
    window.addEventListener("sys-crt-toggle", handleCrtToggle);
    return () => window.removeEventListener("sys-crt-toggle", handleCrtToggle);
  }, []);

  return (
    <div className="relative min-h-screen bg-aviation-bg text-slate-100 selection:bg-aviation-cyan/30 selection:text-aviation-cyan-light overflow-x-hidden">
      
      {/* CRT scan overlay */}
      {crtActive && <div className="crt-overlay" />}

      {/* Floating HUD Widget */}
      <TelemetryHUD />

      {/* Cockpit Navigation Bar */}
      <Navbar />

      {/* Main Content Dashboard */}
      <main className="relative w-full">
        
        {/* Departure HUD Screen */}
        <Hero />

        {/* Pilot Manifest Details */}
        <About />

        {/* Flight Instruments Panels */}
        <Skills />

        {/* Target Acquisition Area */}
        <Projects />

        {/* Timeline Path Checkpoints */}
        <Experience />

        {/* Contact clearance checkpoint */}
        <Contact />

      </main>

      {/* Footer System Telemetry Logs */}
      <Footer />
      
    </div>
  );
}
