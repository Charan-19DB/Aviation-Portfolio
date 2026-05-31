import React, { useState } from "react";
import { Radar, RefreshCw, FileText } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";
import RadarScan from "../components/RadarScan";
import BoardingPass from "../components/BoardingPass";

export default function Projects() {
  const projects = portfolioData.projects;
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="py-20 px-4 md:px-8 max-w-7xl mx-auto select-none">
      
      {/* Section Header */}
      <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-12">
        <span className="font-mono text-sm text-aviation-cyan font-bold text-glow-cyan">04 //</span>
        <h2 className="text-xl md:text-2xl font-mono tracking-widest text-white font-bold uppercase">
          RADAR TARGET ACQUISITION (PROJECTS)
        </h2>
        <span className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Radar Control Oscilloscope (5 cols on lg) */}
        <div className="lg:col-span-5 flex flex-col items-center gap-6">
          <div className="text-center font-mono text-xs text-slate-400">
            <span className="block text-slate-500 font-bold uppercase tracking-wider mb-1">OSCILLOSCOPE VIEW</span>
            <span>CLICK TARGET BLIPS OR USE THE DIRECT ROUTE FLIGHT LIST BELOW</span>
          </div>

          {/* Radar scan sub-component */}
          <RadarScan 
            projects={projects} 
            activeProject={selectedProject} 
            onSelectProject={handleSelectProject} 
          />

          {/* Recruiter-friendly Quick Flight List Selection */}
          <div className="w-full max-w-[340px] md:max-w-[420px] font-mono text-xs">
            <div className="text-slate-500 font-bold mb-2 tracking-wider">DIRECT INBOUND FLIGHTS:</div>
            
            <div className="grid grid-cols-2 gap-2">
              {projects.map((proj) => {
                const isActive = selectedProject.id === proj.id;
                return (
                  <button
                    key={proj.id}
                    onClick={() => handleSelectProject(proj)}
                    className={`p-2.5 rounded border text-left flex flex-col justify-between transition-all ${
                      isActive 
                        ? "border-aviation-cyan bg-aviation-cyan/10 text-aviation-cyan text-glow-cyan" 
                        : "border-slate-800 bg-slate-950/40 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold w-full">
                      <span>{proj.flightNo}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? "bg-aviation-cyan animate-pulse" : "bg-slate-700"
                      }`} />
                    </div>
                    <span className="text-[9px] text-slate-500 mt-1 truncate w-full">{proj.title.split(":")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Boarding Pass Manifest (7 cols on lg) */}
        <div className="lg:col-span-7 flex justify-center w-full">
          <div className="w-full flex flex-col items-center gap-4">
            
            {/* HUD Status tape above pass */}
            <div className="w-full max-w-3xl flex justify-between font-mono text-[9px] text-slate-500 px-2">
              <span>DECK LOCK: TARGET ACQUIRED</span>
              <span className="flex items-center gap-1">
                <RefreshCw className="w-2.5 h-2.5 animate-spin" /> 
                REFRESH RATE: NOMINAL
              </span>
            </div>

            {/* Boarding pass ticket */}
            <BoardingPass project={selectedProject} />
          </div>
        </div>

      </div>

    </section>
  );
}
