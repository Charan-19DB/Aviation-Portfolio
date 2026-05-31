import React from "react";
import { User, Award, ShieldCheck, FileText, Download, GraduationCap } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";
import profileImg from "../assets/profile.png";

export default function About() {
  const { name, callSign, location, clearanceLevel, flightTime, brief } = portfolioData.profile;
  const certifications = portfolioData.certifications;
  const education = portfolioData.education;

  return (
    <section id="about" className="py-20 px-4 md:px-8 max-w-7xl mx-auto select-none">
      
      {/* Section Header */}
      <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-12">
        <span className="font-mono text-sm text-aviation-cyan font-bold text-glow-cyan">02 //</span>
        <h2 className="text-xl md:text-2xl font-mono tracking-widest text-white font-bold uppercase">
          CREW PROFILE LOGS
        </h2>
        <span className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent" />
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Avatar & Tactical Diagnostics (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Avatar / Pilot Silhouette HUD Panel */}
          <div className="glass-panel border border-aviation-cyan/20 p-6 rounded-lg relative overflow-hidden flex flex-col items-center justify-center bg-slate-950/40">
            {/* HUD Corner Accents */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-aviation-cyan/35" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-aviation-cyan/35" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-aviation-cyan/35" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-aviation-cyan/35" />

            <div className="w-40 h-40 rounded-full border border-dashed border-aviation-cyan/30 flex items-center justify-center relative p-1 bg-slate-900/60 mb-6">
              {/* Spinning compass outline */}
              <div className="absolute inset-0 border border-aviation-cyan/25 rounded-full border-t-transparent animate-[spin_8s_linear_infinite]" />
              
              {/* Silhouette outline / Pilot profile image */}
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden border border-slate-800 relative">
                <img 
                  src={profileImg} 
                  alt={name} 
                  className="w-full h-full object-cover object-top transition-all duration-500 hover:scale-110"
                />
                {/* Visual holographic cockpit overlays */}
                <div className="absolute inset-0 bg-aviation-cyan/5 pointer-events-none mix-blend-color" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Profile ID Box */}
            <div className="w-full font-mono text-xs border border-slate-800/80 p-3 rounded bg-slate-900/30">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-500">CREW NAME:</span>
                <span className="font-semibold text-white">{name.split(" ").slice(1).join(" ")}, {name.split(" ")[0]}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-500">CALL SIGN:</span>
                <span className="font-bold text-aviation-cyan text-glow-cyan">{callSign}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-500">BASE REGION:</span>
                <span className="font-semibold text-white">{location}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">RATING:</span>
                <span className="font-bold text-aviation-emerald">{clearanceLevel}</span>
              </div>
            </div>

          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-slate-800/80 p-4 rounded bg-slate-950/40 text-center font-mono">
              <div className="text-[10px] text-slate-500 tracking-wider">TOTAL FLIGHT TIME</div>
              <div className="text-xl font-extrabold text-aviation-cyan text-glow-cyan mt-1">{flightTime}</div>
              <div className="text-[9px] text-slate-400 mt-1">LOGGED HOURS</div>
            </div>
            
            <div className="border border-slate-800/80 p-4 rounded bg-slate-950/40 text-center font-mono">
              <div className="text-[10px] text-slate-500 tracking-wider">CRITICAL INCIDENTS</div>
              <div className="text-xl font-extrabold text-aviation-emerald mt-1">00 / NIL</div>
              <div className="text-[9px] text-slate-400 mt-1">SYSTEMS STABLE</div>
            </div>
          </div>

        </div>

        {/* Right Column: Mission Brief & Ratings licenses (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Mission Briefing Box */}
          <div className="glass-panel border border-aviation-cyan/20 p-6 md:p-8 rounded-lg bg-slate-950/40">
            <div className="flex items-center gap-2 mb-4 font-mono text-xs font-bold text-slate-400">
              <Award className="w-4 h-4 text-aviation-cyan" />
              <span>COMMAND BRIEFING & FLIGHT DIRECTIVE</span>
            </div>
            
            <p className="text-sm text-slate-300 leading-relaxed mb-4 font-sans">
              {brief}
            </p>

            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              Whether deploying cross-platform mobile apps in Flutter, structuring robust backend logic using Node.js, or practicing data structures and algorithms, I execute each development milestone with logical rigor and precision.
            </p>
          </div>

          {/* Flight Academy (Education) */}
          {education && (
            <div className="glass-panel border border-aviation-cyan/20 p-6 md:p-8 rounded-lg bg-slate-950/40">
              <div className="flex items-center gap-2 mb-4 font-mono text-xs font-bold text-slate-400">
                <GraduationCap className="w-4 h-4 text-aviation-blue-light" />
                <span>FLIGHT ACADEMY CHECKPOINT (EDUCATION)</span>
              </div>
              <div className="border border-slate-800/80 p-4 rounded bg-slate-900/30 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono text-xs">
                <div>
                  <span className="font-mono text-[10px] bg-aviation-blue/15 border border-aviation-blue/30 text-aviation-blue-light px-2 py-0.5 rounded font-bold">
                    {education.hub}
                  </span>
                  <h4 className="font-bold text-slate-200 mt-2 text-sm">{education.institution}</h4>
                  <p className="text-aviation-cyan font-semibold text-glow-cyan mt-1">{education.degree}</p>
                </div>
                <div className="text-left md:text-right">
                  <div className="text-[10px] text-slate-500">ACADEMIC PERIOD</div>
                  <div className="font-bold text-slate-300 mt-0.5">{education.period}</div>
                  <div className="text-[10px] text-slate-500 mt-2">RATING (GPA)</div>
                  <div className="font-bold text-aviation-emerald mt-0.5">{education.gpa}</div>
                </div>
              </div>
            </div>
          )}

          {/* Licenses & Ratings (Certifications) */}
          <div className="glass-panel border border-aviation-cyan/20 p-6 md:p-8 rounded-lg bg-slate-950/40">
            <div className="flex items-center gap-2 mb-4 font-mono text-xs font-bold text-slate-400">
              <ShieldCheck className="w-4 h-4 text-aviation-emerald" />
              <span>PILOT TYPE RATINGS & CERTIFICATIONS</span>
            </div>

            <div className="flex flex-col gap-3 font-mono text-xs">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="flex items-start md:items-center justify-between gap-4 border border-slate-800/80 p-3.5 rounded bg-slate-900/30 hover:border-aviation-cyan/25 transition-all"
                >
                  <div className="flex-1">
                    <span className="text-[10px] text-slate-500 block">LICENSE NAME</span>
                    {cert.link ? (
                      <a 
                        href={cert.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="font-bold text-slate-200 text-glow-cyan hover:underline hover:text-aviation-cyan transition-colors"
                      >
                        {cert.name}
                      </a>
                    ) : (
                      <span className="font-bold text-slate-200 text-glow-cyan">{cert.name}</span>
                    )}
                  </div>
                  
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-slate-500 block">ISSUED BY</span>
                    <span className="font-semibold text-aviation-cyan">{cert.issuer}</span>
                  </div>

                  <div className="hidden md:block text-right">
                    <span className="text-[10px] text-slate-500 block">RATING YEAR</span>
                    <span className="font-bold text-aviation-emerald">{cert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Download Resume / Flight Manifest Button */}
          <div className="flex justify-end">
            <a 
              href={portfolioData.socials.resume} 
              download="Charan_Kurupudi_Resume.pdf"
              className="flex items-center gap-2 font-mono text-xs font-bold bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-aviation-cyan/35 text-aviation-cyan text-glow-cyan py-4 px-6 rounded-lg transition-all"
            >
              <Download className="w-4 h-4 animate-bounce" />
              <span>DOWNLOAD RESUME (FLIGHT MANIFEST)</span>
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}
