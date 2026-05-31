import React, { useState, useEffect, useRef } from "react";
import { Plane } from "lucide-react";

export default function RadarScan({ projects, activeProject, onSelectProject }) {
  const radarRef = useRef(null);
  const [range, setRange] = useState(40); // NM ranges: 40, 20, 10, 5

  // Helper to convert coordinate percentage (-100 to 100) to style percentage (0% to 100%)
  const getStyleCoords = (coords) => {
    // Zoom factor based on selected range (reference of 40NM = 1.0)
    const scale = 40 / range;
    const scaledX = coords.x * scale;
    const scaledY = coords.y * scale;

    // x: -100 to 100 -> left: 0% to 100%
    const left = 50 + (scaledX / 2);
    // y: -100 to 100 -> top: 0% to 100% (y is positive going up)
    const top = 50 - (scaledY / 2);

    // Calculate distance from center circle
    const distFromCenter = Math.sqrt(scaledX * scaledX + scaledY * scaledY);
    const isOutOfBounds = distFromCenter > 95; // clip slightly before edge

    return { left: `${left}%`, top: `${top}%`, isOutOfBounds };
  };

  return (
    <div className="relative w-full max-w-[340px] md:max-w-[420px] aspect-square rounded-full border border-aviation-cyan/20 bg-slate-950/60 p-4 shadow-2xl mx-auto overflow-hidden select-none">
      
      {/* Scope Grid Background */}
      <div className="absolute inset-0 rounded-full hud-grid opacity-20" />
      <div className="absolute inset-0 rounded-full hud-grid-fine opacity-20" />

      {/* Radar Sweep Rotating Arm */}
      <div className="absolute inset-0 rounded-full pointer-events-none z-10">
        <div className="w-full h-full rounded-full sweep-radar relative">
          {/* Sweeper blade gradient */}
          <div 
            className="absolute top-1/2 left-1/2 w-1/2 h-[2px] origin-left bg-gradient-to-r from-aviation-cyan to-transparent"
            style={{ transform: "rotate(-90deg)" }}
          />
          {/* Glow shadow sector */}
          <div 
            className="absolute top-0 left-0 w-1/2 h-1/2 origin-bottom-right"
            style={{
              background: "conic-gradient(from 180deg at 100% 100%, rgba(6, 182, 212, 0.15) 0deg, transparent 90deg)",
              transform: "rotate(90deg)"
            }}
          />
        </div>
      </div>

      {/* Range controls button deck */}
      <div className="absolute top-4 right-4 z-20 flex gap-1 font-mono text-[8px]">
        {[40, 20, 10, 5].map((r) => (
          <button
            key={r}
            onClick={(e) => {
              e.stopPropagation();
              setRange(r);
              window.dispatchEvent(new CustomEvent("sys-log", { detail: `RADAR SCOPE: RESOLUTION SWITCHED TO ${r} NM` }));
            }}
            className={`px-1.5 py-0.5 border rounded cursor-pointer transition-all duration-300 font-bold ${
              range === r 
                ? "border-aviation-cyan bg-aviation-cyan/20 text-aviation-cyan" 
                : "border-slate-800 bg-slate-950/80 text-slate-400 hover:text-slate-200 hover:border-slate-700"
            }`}
          >
            {r}NM
          </button>
        ))}
      </div>

      {/* Concentric Calibration Rings */}
      <div className="absolute inset-2 border border-dashed border-aviation-cyan/10 rounded-full pointer-events-none" />
      <div className="absolute inset-12 border border-aviation-cyan/15 rounded-full pointer-events-none flex items-center justify-center">
        <span className="text-[8px] font-mono text-aviation-cyan/40 absolute top-1 font-bold">{(range * 0.75).toFixed(0)}NM</span>
      </div>
      <div className="absolute inset-24 border border-dashed border-aviation-cyan/10 rounded-full pointer-events-none flex items-center justify-center">
        <span className="text-[8px] font-mono text-aviation-cyan/40 absolute top-1 font-bold">{(range * 0.5).toFixed(0)}NM</span>
      </div>
      <div className="absolute inset-36 border border-aviation-cyan/20 rounded-full pointer-events-none flex items-center justify-center">
        <span className="text-[8px] font-mono text-aviation-cyan/40 absolute top-1 font-bold font-bold">{(range * 0.25).toFixed(1)}NM</span>
      </div>

      {/* Radar Crosshairs Axis */}
      <div className="absolute top-0 bottom-0 left-1/2 -ml-[0.5px] w-[1px] bg-aviation-cyan/10 pointer-events-none" />
      <div className="absolute left-0 right-0 top-1/2 -mt-[0.5px] h-[1px] bg-aviation-cyan/10 pointer-events-none" />

      {/* Angular Marks (Degrees) */}
      <div className="absolute top-1 left-1/2 -translate-x-1/2 font-mono text-[8px] text-aviation-cyan/40 font-bold">000°</div>
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[8px] text-aviation-cyan/40 font-bold">180°</div>
      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 font-mono text-[8px] text-aviation-cyan/40 font-bold">270°</div>
      <div className="absolute right-1.5 top-1/2 -translate-y-1/2 font-mono text-[8px] text-aviation-cyan/40 font-bold">090°</div>

      {/* Center Origin Dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-aviation-cyan rounded-full border border-aviation-bg z-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border border-aviation-cyan/40 rounded-full animate-ping z-10" />

      {/* Project Targets */}
      {projects.map((project) => {
        const coords = getStyleCoords(project.radarCoords);
        const isActive = activeProject && activeProject.id === project.id;
        
        // Hide blips that scale outside the display circle
        if (coords.isOutOfBounds) return null;

        return (
          <button
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group z-30 transition-all duration-500 hover:scale-125 focus:outline-none"
            style={{ left: coords.left, top: coords.top }}
          >
            {/* Target Dot */}
            <div className="relative w-4 h-4 flex items-center justify-center">
              <span className={`absolute w-full h-full rounded-full ${
                isActive 
                  ? "bg-aviation-cyan/30 border border-aviation-cyan pulse-target" 
                  : "bg-aviation-emerald/20 group-hover:bg-aviation-cyan/30"
              }`} />
              
              <div className={`w-2 h-2 rounded-full border border-aviation-bg transition-all ${
                isActive 
                  ? "bg-aviation-cyan shadow-[0_0_8px_#06b6d4]" 
                  : "bg-aviation-emerald group-hover:bg-aviation-cyan"
              }`} />
              
              {/* Floating ID Tag near dot */}
              <div className={`absolute left-5 top-[-4px] font-mono text-[8px] font-bold px-1 rounded border tracking-wider transition-all select-none ${
                isActive 
                  ? "bg-aviation-cyan/15 border-aviation-cyan text-aviation-cyan text-glow-cyan" 
                  : "bg-slate-950/80 border-slate-800 text-slate-400 group-hover:text-aviation-cyan group-hover:border-aviation-cyan/30"
              }`}>
                {project.flightNo}
              </div>
            </div>
            
            {/* Target Acquisition Crosshair Overlay on Hover/Active */}
            {isActive && (
              <div className="absolute -inset-2 border border-dashed border-aviation-cyan/60 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none" />
            )}
          </button>
        );
      })}

      {/* Telemetry Stats Overlay inside Radar */}
      <div className="absolute bottom-4 left-4 right-4 font-mono text-[9px] text-slate-500 flex justify-between pointer-events-none z-20">
        <div>RANGE: {range} NM</div>
        <div className="text-aviation-cyan/70 font-semibold animate-pulse">RADAR SWEEP ACTIVE</div>
        <div>TGT LCKD: {projects.filter(p => !getStyleCoords(p.radarCoords).isOutOfBounds).length}</div>
      </div>
      
    </div>
  );
}
