import React from "react";
import { ExternalLink, Calendar, Star, Compass } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function BoardingPass({ project }) {
  if (!project) return null;

  // Render a mini 6x6 QR code using styled blocks for maximum visual premium feel
  const qrGrid = [
    [1,1,1,0,1,1],
    [1,0,0,1,0,1],
    [1,1,1,0,1,0],
    [0,1,0,1,1,1],
    [1,0,1,1,0,0],
    [1,1,0,0,1,1]
  ];

  return (
    <div className="relative w-full max-w-3xl glass-panel rounded-xl border border-aviation-cyan/25 overflow-hidden flex flex-col md:flex-row shadow-2xl select-none">
      
      {/* Semicircle Ticket Punches (Notches) on borders */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-8 bg-aviation-bg border-r border-t border-b border-aviation-cyan/25 rounded-r-full hidden md:block z-10" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-4 h-8 bg-aviation-bg border-l border-t border-b border-aviation-cyan/25 rounded-l-full hidden md:block z-10" />
      
      {/* LEFT SECTION: Main Flight Manifest (70% width) */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-dashed border-slate-800 relative">
        
        {/* Ticket Top-bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="bg-aviation-cyan/10 border border-aviation-cyan/30 text-aviation-cyan text-[10px] font-mono px-2 py-0.5 rounded font-bold tracking-widest text-glow-cyan">
              {project.class}
            </span>
          </div>
          <div className="font-mono text-xs text-right">
            <span className="text-slate-500">FLIGHT STATUS: </span>
            <span className={`font-bold ${
              project.status === "ON TIME" ? "text-aviation-emerald" : 
              project.status === "EN ROUTE" ? "text-aviation-cyan" : "text-aviation-orange"
            }`}>{project.status}</span>
          </div>
        </div>

        {/* Origin / Destination - Large Airport Codes Style */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-[45%]">
            <div className="text-[10px] font-mono text-slate-500 tracking-wider">PROPULSION (DEPARTURE)</div>
            <div className="text-xl md:text-2xl font-bold font-mono text-white truncate" title={project.from}>
              {project.from.split(" / ")[0]}
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-1 truncate">
              {project.from.split(" / ")[1] || "STACK LAYER 1"}
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center px-4 relative">
            {/* Horizontal route line with airplane in middle */}
            <div className="w-full h-[1px] bg-slate-800 relative flex items-center justify-center">
              <div className="absolute w-2 h-2 rounded-full bg-aviation-cyan/50" />
              <Compass className="w-4 h-4 text-aviation-cyan bg-aviation-slate rounded-full p-0.5 animate-spin" style={{ animationDuration: "15s" }} />
            </div>
            <span className="text-[9px] font-mono text-aviation-cyan mt-1 tracking-widest">{project.flightNo}</span>
          </div>

          <div className="w-[45%] text-right">
            <div className="text-[10px] font-mono text-slate-500 tracking-wider">DEPLOYMENT (ARRIVAL)</div>
            <div className="text-xl md:text-2xl font-bold font-mono text-aviation-cyan text-glow-cyan truncate" title={project.to}>
              {project.to.split(" / ")[0]}
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-1 truncate">
              {project.to.split(" / ")[1] || "SYSTEM HOST"}
            </div>
          </div>
        </div>

        {/* Project Manifest Details */}
        <div className="mb-6">
          <h3 className="font-mono text-sm font-bold text-white mb-2 tracking-wide">{project.title}</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">{project.description}</p>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tags.map((tag, idx) => (
            <span 
              key={idx} 
              className="text-[9px] font-mono bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded hover:text-aviation-cyan hover:border-aviation-cyan/20 transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>

      </div>

      {/* RIGHT SECTION: Stub / Tear-away Receipt (30% width) */}
      <div className="w-full md:w-64 p-6 md:p-8 stripes-bg flex flex-col justify-between bg-slate-950/40 relative">
        
        {/* Semicircle Ticket Punches inside stub for layout aligning */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-aviation-bg border-b border-l border-r border-aviation-cyan/25 rounded-b-full hidden md:block" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-aviation-bg border-t border-l border-r border-aviation-cyan/25 rounded-t-full hidden md:block" />

        {/* Stub Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="font-mono text-xs">
            <div className="text-slate-500 text-[10px]">SEAT</div>
            <div className="font-bold text-white text-base tracking-wide">{project.seat}</div>
          </div>
          <div className="font-mono text-xs text-right">
            <div className="text-slate-500 text-[10px]">GATE</div>
            <div className="font-bold text-aviation-cyan text-base tracking-wide text-glow-cyan">{project.gate}</div>
          </div>
        </div>

        {/* Passenger Info */}
        <div className="font-mono text-xs mb-6">
          <div className="text-slate-500 text-[10px]">PASSENGER</div>
          <div className="font-bold text-slate-300">
            {portfolioData.profile.name.split(" ").reverse().join(" / ").toUpperCase()}
          </div>
          <div className="text-[10px] text-slate-500 mt-1">CLASS: FIRST</div>
        </div>

        {/* QR Code and Barcode styling */}
        <div className="flex items-center justify-between gap-4 mt-auto mb-6">
          {/* Custom drawn QR Code */}
          <div className="w-14 h-14 bg-slate-900 border border-aviation-cyan/20 p-1.5 rounded flex flex-col gap-[2px] justify-between">
            {qrGrid.map((row, rIdx) => (
              <div key={rIdx} className="flex gap-[2px] justify-between h-full">
                {row.map((cell, cIdx) => (
                  <div 
                    key={cIdx} 
                    className={`flex-1 aspect-square rounded-[1px] ${
                      cell === 1 ? "bg-aviation-cyan" : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Barcode styling */}
          <div className="flex-1 flex flex-col items-center">
            <div className="h-10 w-full flex items-center justify-between gap-[2px] px-1 opacity-70">
              {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1].map((w, idx) => (
                <div 
                  key={idx} 
                  className="h-full bg-slate-400" 
                  style={{ flexGrow: w }} 
                />
              ))}
            </div>
            <span className="text-[8px] font-mono text-slate-500 tracking-widest mt-1">GATE-PASS {project.flightNo}</span>
          </div>
        </div>

        {/* Action Clearance CTAs */}
        <div className="flex gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 font-mono text-[10px] font-bold border border-slate-800 hover:border-aviation-cyan/35 text-slate-400 hover:text-aviation-cyan bg-slate-950/80 hover:bg-aviation-cyan/5 py-2 px-2.5 rounded transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>CODE</span>
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 font-mono text-[10px] font-bold bg-aviation-cyan hover:bg-aviation-cyan-light text-slate-950 py-2 px-2.5 rounded transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>BOARD</span>
            </a>
          )}
        </div>

      </div>

    </div>
  );
}
