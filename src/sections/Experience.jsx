import React from "react";
import { Compass, CheckSquare, Briefcase, MapPin, Calendar } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";

export default function Experience() {
  const experiences = portfolioData.experience;

  return (
    <section id="experience" className="py-20 px-4 md:px-8 max-w-5xl mx-auto select-none">
      
      {/* Section Header */}
      <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-16">
        <span className="font-mono text-sm text-aviation-cyan font-bold text-glow-cyan">05 //</span>
        <h2 className="text-xl md:text-2xl font-mono tracking-widest text-white font-bold uppercase">
          FLIGHT ROUTE WAYPOINTS (EXPERIENCE)
        </h2>
        <span className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent" />
      </div>

      {/* Waypoint Timeline */}
      <div className="relative border-l border-slate-850 pl-6 md:pl-10 ml-4 md:ml-8 flex flex-col gap-12">
        
        {/* Glow Vertical Flight Path Line overlay */}
        <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-aviation-blue via-aviation-cyan to-aviation-emerald opacity-60" />

        {experiences.map((exp, index) => (
          <div key={exp.id} className="relative">
            
            {/* Waypoint Node Hub Circle on Timeline */}
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 md:w-6 md:h-6 rounded-full border border-aviation-cyan bg-slate-950 flex items-center justify-center z-10">
              <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-aviation-cyan animate-pulse" />
            </span>

            {/* Waypoint Card Container */}
            <div className="glass-panel border border-aviation-cyan/20 p-5 md:p-6 rounded-lg bg-slate-950/40 relative glass-panel-hover transition-all">
              
              {/* Corner Tag */}
              <span className="absolute top-2 right-2 font-mono text-[9px] text-slate-500 font-bold">
                WP_{index + 1}
              </span>

              {/* Waypoint Identity Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-800/60 pb-3.5 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] bg-aviation-blue/15 border border-aviation-blue/30 text-aviation-blue-light px-2 py-0.5 rounded font-bold">
                      {exp.hub}
                    </span>
                    <h3 className="font-bold text-base text-white tracking-wide">{exp.company}</h3>
                  </div>
                  <div className="text-xs text-aviation-cyan font-mono font-semibold text-glow-cyan mt-1">
                    {exp.role}
                  </div>
                </div>

                <div className="font-mono text-right text-[10px] md:text-xs">
                  <div className="flex items-center md:justify-end gap-1.5 text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center md:justify-end gap-1.5 text-slate-500 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-600" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Waypoint Crew Log Details */}
              <div>
                <div className="text-[10px] font-mono text-slate-500 font-bold mb-2 flex items-center gap-1.5">
                  <CheckSquare className="w-3.5 h-3.5 text-aviation-emerald" />
                  <span>FLIGHT DECK LOG & COMMAND LOGISTICS:</span>
                </div>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans pl-5 border-l border-slate-850">
                  {exp.flightLog}
                </p>
              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
