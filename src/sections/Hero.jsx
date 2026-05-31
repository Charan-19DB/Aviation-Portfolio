import React from "react";
import { motion } from "framer-motion";
import { Terminal, ArrowRight, ShieldAlert, Cpu } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";
import FlightPath from "../components/FlightPath";

export default function Hero() {
  const { name, title, brief, callSign, flightTime, location } = portfolioData.profile;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen pt-24 pb-12 flex flex-col justify-center items-center relative overflow-hidden select-none px-4 md:px-8"
    >
      
      {/* HUD Telemetry Calibration Markings (Visual elements) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full hud-grid opacity-10" />
        <div className="w-full h-full hud-grid-fine opacity-20" />
        
        {/* HUD Pitch Ladder (left & right lines representing altitude pitch) */}
        <div className="absolute left-[8%] md:left-[15%] top-1/3 bottom-1/3 w-6 border-l border-r border-aviation-cyan/20 flex flex-col justify-between text-[8px] font-mono text-aviation-cyan/40">
          <div>— 30</div>
          <div>— 20</div>
          <div className="text-aviation-cyan font-bold">— 10</div>
          <div>— 00</div>
          <div className="text-aviation-cyan font-bold">— -10</div>
          <div>— -20</div>
          <div>— -30</div>
        </div>

        <div className="absolute right-[8%] md:right-[15%] top-1/3 bottom-1/3 w-6 border-l border-r border-aviation-cyan/20 flex flex-col justify-between text-[8px] font-mono text-aviation-cyan/40 text-right">
          <div>30 —</div>
          <div>20 —</div>
          <div className="text-aviation-cyan font-bold">10 —</div>
          <div>00 —</div>
          <div className="text-aviation-cyan font-bold">-10 —</div>
          <div>-20 —</div>
          <div>-30 —</div>
        </div>

        {/* HUD Vector Crosshairs (Center grid overlay) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-dashed border-aviation-cyan/15 rounded-full flex items-center justify-center">
          <div className="w-32 h-32 border border-aviation-cyan/10 rounded-full flex items-center justify-center">
            <div className="w-12 h-[1px] bg-aviation-cyan/25" />
            <div className="h-12 w-[1px] bg-aviation-cyan/25 absolute" />
          </div>
        </div>
      </div>

      {/* Decorative Flight Path in Hero background */}
      <div className="absolute top-[10%] md:top-[15%] left-1/2 -translate-x-1/2 w-full max-w-4xl opacity-35 z-0 pointer-events-none">
        <FlightPath 
          width={800} 
          height={220} 
          startX={100} 
          startY={180} 
          endX={700} 
          endY={60} 
          fromName="KKD (DEPARTURE)" 
          toName="HYD (DESTINATION)"
        />
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl text-center z-10 flex flex-col items-center mt-6">
        
        {/* Top telemetry pill */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 border border-aviation-cyan/20 px-3.5 py-1.5 rounded-full bg-aviation-slate/60 text-[10px] font-mono tracking-widest text-slate-400 mb-6 border-glow-cyan"
        >
          <span className="w-2 h-2 rounded-full bg-aviation-emerald animate-pulse" />
          <span>MISSION CONTROL ACTIVE</span>
          <span className="text-slate-600">//</span>
          <span className="text-aviation-cyan font-semibold text-glow-cyan">GPS: LOCK</span>
        </motion.div>

        {/* Name / Title HUD Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="glass-panel border border-aviation-cyan/20 p-6 md:p-10 rounded-lg max-w-3xl w-full mb-8 relative"
        >
          {/* Corner brackets */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-aviation-cyan/35" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-aviation-cyan/35" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-aviation-cyan/35" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-aviation-cyan/35" />

          {/* Sub-heading / Pilot ID */}
          <div className="text-[10px] font-mono text-slate-400 mb-2 tracking-[0.25em] font-semibold text-center w-full uppercase">
            FLIGHT DECK MANIFEST // CREW RECORD ID-763D
          </div>

          {/* Main Name */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-3">
            {name}
          </h1>

          {/* Large Title */}
          <h2 className="text-lg md:text-2xl font-mono text-aviation-cyan tracking-widest mb-6 font-bold text-glow-cyan">
            {title}
          </h2>

          <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {brief}
          </p>

          {/* HUD Status Bar inside box */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-800/80 mt-8 pt-6 font-mono text-[10px] text-slate-400 text-left">
            <div>
              <span className="text-slate-500 block">CALLSIGN</span>
              <span className="font-bold text-white tracking-widest text-glow-cyan text-xs">{callSign}</span>
            </div>
            <div>
              <span className="text-slate-500 block">FLIGHT LOG TIME</span>
              <span className="font-bold text-aviation-emerald text-xs">{flightTime}</span>
            </div>
            <div>
              <span className="text-slate-500 block">GRID COORDINATE</span>
              <span className="font-bold text-white text-xs">{location}</span>
            </div>
            <div>
              <span className="text-slate-500 block">SYSTEM STATUS</span>
              <span className="font-bold text-aviation-cyan text-xs flex items-center gap-1">
                ONLINE
                <span className="w-1.5 h-1.5 bg-aviation-emerald rounded-full animate-ping" />
              </span>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="flex items-center justify-center gap-2 font-mono text-xs font-bold bg-aviation-cyan hover:bg-aviation-cyan-light text-slate-950 px-8 py-4 rounded transition-all duration-300 shadow-lg shadow-aviation-cyan/15 group"
          >
            <span>INITIATE FLIGHT PLAN</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          
          <button
            onClick={() => scrollToSection("contact")}
            className="flex items-center justify-center gap-2 font-mono text-xs font-bold border border-slate-800 hover:border-aviation-cyan/35 text-slate-300 hover:text-aviation-cyan bg-slate-950/40 hover:bg-aviation-cyan/5 px-8 py-4 rounded transition-all duration-300"
          >
            <Terminal className="w-4 h-4" />
            <span>REQUEST CLEARANCE</span>
          </button>
        </motion.div>
        
      </div>
      
    </section>
  );
}
