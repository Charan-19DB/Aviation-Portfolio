import React, { useState, useEffect } from "react";
import { Monitor, Server, Smartphone, Compass, ChevronRight, Gauge } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";

export default function Skills() {
  const { dials, categories } = portfolioData.skills;

  const [gauges, setGauges] = useState(
    dials.map((d) => ({
      ...d,
      currentValue: d.value,
      currentStatus: d.status,
      isCalibrating: false
    }))
  );

  // Icon mapping helper
  const getIcon = (iconName) => {
    switch (iconName) {
      case "Monitor": return <Monitor className="w-5 h-5 text-aviation-cyan" />;
      case "Server": return <Server className="w-5 h-5 text-aviation-blue-light" />;
      case "Smartphone": return <Smartphone className="w-5 h-5 text-aviation-emerald" />;
      case "Compass": return <Compass className="w-5 h-5 text-aviation-orange" />;
      default: return <Gauge className="w-5 h-5 text-slate-400" />;
    }
  };

  // Dial color mapping helper
  const getDialColors = (color) => {
    switch (color) {
      case "cyan": return { stroke: "#06b6d4", bg: "rgba(6,182,212,0.1)", text: "text-aviation-cyan text-glow-cyan" };
      case "blue": return { stroke: "#60a5fa", bg: "rgba(96,165,250,0.1)", text: "text-aviation-blue-light" };
      case "emerald": return { stroke: "#10b981", bg: "rgba(16,185,129,0.1)", text: "text-aviation-emerald text-glow-emerald" };
      case "orange": return { stroke: "#f97316", bg: "rgba(249,115,22,0.1)", text: "text-aviation-orange" };
      default: return { stroke: "#6b7280", bg: "rgba(107,114,128,0.1)", text: "text-slate-400" };
    }
  };

  const handleCalibrate = (id) => {
    const gauge = gauges.find((g) => g.id === id);
    if (!gauge || gauge.isCalibrating) return;

    // Phase 1: Climb value to max
    setGauges((prev) =>
      prev.map((g) => {
        if (g.id === id) {
          return {
            ...g,
            isCalibrating: true,
            currentValue: 100,
            currentStatus: "BOOSTING..."
          };
        }
        return g;
      })
    );

    window.dispatchEvent(new CustomEvent("sys-log", { detail: `SYS_TEST: INITIATED CALIBRATION FOR '${gauge.name.toUpperCase()}'` }));

    // Phase 2: Success lock
    setTimeout(() => {
      setGauges((prev) =>
        prev.map((g) => {
          if (g.id === id) {
            return {
              ...g,
              currentStatus: "LOCK: 100% OK"
            };
          }
          return g;
        })
      );
      window.dispatchEvent(new CustomEvent("sys-log", { detail: `SYS_TEST: '${gauge.name.toUpperCase()}' CALIBRATED NOMINAL` }));
    }, 1000);

    // Phase 3: Settle back to default
    setTimeout(() => {
      setGauges((prev) =>
        prev.map((g) => {
          if (g.id === id) {
            return {
              ...g,
              isCalibrating: false,
              currentValue: g.value,
              currentStatus: g.status
            };
          }
          return g;
        })
      );
      window.dispatchEvent(new CustomEvent("sys-log", { detail: `SYS_TEST: '${gauge.name.toUpperCase()}' BUS RESTORED` }));
    }, 2200);
  };

  // Listen to system diagnostic signals from console
  useEffect(() => {
    const handleGlobalDiagnose = () => {
      gauges.forEach((gauge, idx) => {
        setTimeout(() => {
          handleCalibrate(gauge.id);
        }, idx * 350);
      });
    };

    window.addEventListener("sys-diagnose-flash", handleGlobalDiagnose);
    return () => window.removeEventListener("sys-diagnose-flash", handleGlobalDiagnose);
  }, [gauges]);

  return (
    <section id="skills" className="py-20 px-4 md:px-8 max-w-7xl mx-auto select-none">
      
      {/* Section Header */}
      <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-12">
        <span className="font-mono text-sm text-aviation-cyan font-bold text-glow-cyan">03 //</span>
        <h2 className="text-xl md:text-2xl font-mono tracking-widest text-white font-bold uppercase">
          GLASS COCKPIT DIAGNOSTICS
        </h2>
        <span className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent" />
      </div>

      {/* Top Section: Primary Cockpit Gauges (Dials) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {gauges.map((dial) => {
          const colors = getDialColors(dial.color);
          const radius = 45;
          const strokeWidth = 5;
          const circumference = 2 * Math.PI * radius;
          // Offset based on value percentage
          const strokeDashoffset = circumference - (dial.currentValue / 100) * circumference;

          return (
            <button 
              key={dial.id}
              onClick={() => handleCalibrate(dial.id)}
              disabled={dial.isCalibrating}
              className="glass-panel border border-aviation-cyan/20 p-5 rounded-lg flex flex-col items-center justify-center bg-slate-950/40 relative cursor-pointer text-left w-full group hover:border-aviation-cyan/35 transition-all duration-300 focus:outline-none"
            >
              {/* Spinning compass ticks inside dial */}
              <div className="absolute inset-4 border border-dashed border-slate-800/50 rounded-full pointer-events-none" />

              {/* Gauge Circular Arc SVG */}
              <div className="relative w-28 h-28 mb-3">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Faded track circle */}
                  <circle
                    cx="56"
                    cy="56"
                    r={radius}
                    fill="transparent"
                    stroke="rgba(30, 41, 59, 0.4)"
                    strokeWidth={strokeWidth}
                  />
                  {/* Glowing progress arc */}
                  <circle
                    cx="56"
                    cy="56"
                    r={radius}
                    fill="transparent"
                    stroke={colors.stroke}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                
                {/* Gauge Icon Overlay in center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-2 bg-slate-900 rounded-full border border-slate-800 flex items-center justify-center transition-transform group-hover:scale-110">
                    {getIcon(dial.icon)}
                  </div>
                </div>
              </div>

              {/* Text Telemetry */}
              <div className="text-center font-mono">
                <div className="text-[10px] text-slate-500 font-bold tracking-wider">{dial.name}</div>
                <div className={`text-sm font-extrabold mt-0.5 ${colors.text}`}>{dial.currentStatus}</div>
              </div>
              
              {/* Dial Calibration notches */}
              <span className="absolute top-2 right-2 text-[8px] font-mono text-slate-600 transition-colors group-hover:text-aviation-cyan font-semibold">
                {dial.isCalibrating ? "CALIBRATING" : "CLICK TO TEST"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Section: Instrument Breakdowns (Progress Bars by Category) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category, index) => (
          <div 
            key={index}
            className="glass-panel border border-aviation-cyan/20 p-6 rounded-lg bg-slate-950/40"
          >
            {/* Category Header */}
            <div className="flex items-center gap-2 mb-6 border-b border-slate-800/80 pb-3 font-mono text-xs font-bold text-slate-400">
              <ChevronRight className="w-4 h-4 text-aviation-cyan animate-pulse" />
              <span>{category.title.toUpperCase()}</span>
            </div>

            {/* List of skills */}
            <div className="flex flex-col gap-4 font-mono text-[11px]">
              {category.items.map((item, itemIdx) => (
                <div key={itemIdx} className="flex flex-col">
                  {/* Label & Value */}
                  <div className="flex justify-between mb-1.5 text-slate-300 font-semibold">
                    <span>{item.name}</span>
                    <span className="text-slate-400">{item.level.toFixed(1)}%</span>
                  </div>

                  {/* High-tech grid bar */}
                  <div className="w-full h-2.5 bg-slate-950 border border-slate-900 rounded flex overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-aviation-blue to-aviation-cyan relative transition-all duration-1000 ease-out"
                      style={{ width: `${item.level}%` }}
                    />
                    
                    {/* Visual Segment Calibrations */}
                    <div className="absolute flex justify-between w-full h-full px-1 pointer-events-none opacity-20">
                      {[10,20,30,40,50,60,70,80,90].map((v) => (
                        <div key={v} className="w-[1px] h-full bg-slate-400" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
