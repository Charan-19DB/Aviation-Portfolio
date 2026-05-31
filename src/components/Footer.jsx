import React from "react";
import { Mail, HelpCircle, Terminal as TermIcon, Code } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";

// Inline brand icon SVGs to replace missing exports in modern Lucide React
const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const telemetryLines = [
    { label: "SYS STATUS", val: "NOMINAL (OK)", color: "text-aviation-emerald" },
    { label: "GNSS LOCK", val: "3D-FIX (12 SAT)", color: "text-aviation-emerald" },
    { label: "COMM LINK", val: "VHF ACTIVE", color: "text-aviation-emerald" },
    { label: "XPNDR CODE", val: "7000 (VFR)", color: "text-aviation-cyan" }
  ];

  return (
    <footer className="w-full glass-panel border-t border-aviation-cyan/15 px-6 py-8 mt-20 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Coordinates and System Status */}
        <div className="font-mono text-xs flex flex-col gap-2">
          <div className="text-slate-400 font-bold tracking-wider flex items-center gap-1.5 mb-1">
            <TermIcon className="w-3.5 h-3.5 text-aviation-cyan" />
            CONSOLE TELEMETRY
          </div>
          <div className="grid grid-cols-2 gap-y-1 gap-x-4 border border-slate-800/80 p-3 rounded bg-slate-950/40">
            <div>
              <span className="text-slate-500 text-[10px]">LATITUDE:</span>
              <span className="block text-slate-300 font-semibold tracking-wider">16.9891° N</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px]">LONGITUDE:</span>
              <span className="block text-slate-300 font-semibold tracking-wider">82.2475° E</span>
            </div>
            <div className="col-span-2 border-t border-slate-800/50 my-1.5" />
            {telemetryLines.map((line, idx) => (
              <div key={idx} className="flex justify-between col-span-2 text-[10px]">
                <span className="text-slate-500">{line.label}:</span>
                <span className={`${line.color} font-bold`}>{line.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Column: Mission Statement & Licensing */}
        <div className="flex flex-col justify-center items-center text-center">
          <div className="font-mono text-xs text-slate-400 mb-2 font-bold tracking-wider">
            [ FLIGHT LOGS TERMINATED ]
          </div>
          <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
            Developer Portfolio designed for enterprise software recruiters. Engineered utilizing React + Vite, Tailwind CSS, Framer Motion, and GSAP.
          </p>
          <div className="text-[10px] font-mono text-slate-600 mt-4">
            © {currentYear} {portfolioData.profile.name}. All systems operational.
          </div>
        </div>

        {/* Right Column: Radio Frequencies (Social Links) */}
        <div className="flex flex-col justify-between items-start md:items-end font-mono">
          <div className="text-xs text-slate-400 font-bold tracking-wider mb-2 md:text-right w-full">
            ESTABLISH COMMS
          </div>
          <div className="flex flex-wrap gap-2 w-full justify-start md:justify-end">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-aviation-cyan border border-slate-800 hover:border-aviation-cyan/35 px-3 py-1.5 rounded bg-slate-950/30 transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GITHUB</span>
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-aviation-cyan border border-slate-800 hover:border-aviation-cyan/35 px-3 py-1.5 rounded bg-slate-950/30 transition-all"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LINKEDIN</span>
            </a>
            {portfolioData.socials.leetcode && (
              <a
                href={portfolioData.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-aviation-cyan border border-slate-800 hover:border-aviation-cyan/35 px-3 py-1.5 rounded bg-slate-950/30 transition-all"
              >
                <Code className="w-3.5 h-3.5" />
                <span>LEETCODE</span>
              </a>
            )}
            <a
              href={`mailto:${portfolioData.socials.email}`}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-aviation-cyan border border-slate-800 hover:border-aviation-cyan/35 px-3 py-1.5 rounded bg-slate-950/30 transition-all"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>EMAIL</span>
            </a>
          </div>
          <div className="text-[10px] text-slate-500 mt-4 md:text-right w-full">
            FREQ: 121.50 MHz (Emergency Guard)
          </div>
        </div>

      </div>
    </footer>
  );
}
