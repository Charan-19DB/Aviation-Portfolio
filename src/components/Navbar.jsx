import React, { useState, useEffect } from "react";
import { Terminal, Plane, Menu, X, ShieldAlert, Cpu } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [altitude, setAltitude] = useState(1200);
  const [currentTime, setCurrentTime] = useState("");
  const [activeSection, setActiveSection] = useState("hero");
  const [isAutopilot, setIsAutopilotState] = useState(false);

  const isAutopilotRef = React.useRef(false);
  const setIsAutopilot = (val) => {
    isAutopilotRef.current = val;
    setIsAutopilotState(val);
  };

  useEffect(() => {
    // Scroll event listener for altitude and active section updates
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      
      if (!isAutopilotRef.current) {
        // Calculate dynamic altitude (1,200ft ground to 35,000ft cruise)
        const ratio = scrollHeight > 0 ? scrollPos / scrollHeight : 0;
        const currentAlt = Math.floor(1200 + ratio * 33800);
        setAltitude(currentAlt);
      }

      // Simple active section detection
      const sections = ["hero", "about", "skills", "projects", "experience", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Dynamic Clock in UTC format
    const updateTime = () => {
      const date = new Date();
      const format = date.toISOString().slice(11, 19) + " UTC";
      setCurrentTime(format);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Listen for takeoff and autopilot events
  useEffect(() => {
    const handleTakeoff = () => {
      setIsAutopilot(true);
      let current = altitude;
      
      const interval = setInterval(() => {
        current += Math.floor(600 + Math.random() * 400);
        if (current >= 35000) {
          current = 35000;
          setAltitude(35000);
          clearInterval(interval);
          window.dispatchEvent(new CustomEvent("sys-log", { detail: "CRUISE ALTITUDE SUSTAINED at 35,000 FT (LEVEL)" }));
          setTimeout(() => {
            setIsAutopilot(false);
          }, 3000);
        } else {
          setAltitude(current);
          if (Math.random() > 0.75) {
            window.dispatchEvent(new CustomEvent("sys-log", { detail: `CLIMB STATUS: ${current.toLocaleString()} FT (AUTO)` }));
          }
        }
      }, 70);
    };

    const handleAutopilot = () => {
      if (isAutopilotRef.current) return;
      
      setIsAutopilot(true);
      window.dispatchEvent(new CustomEvent("sys-log", { detail: "AUTOPILOT ENGAGED. DO NOT TOUCH CONTROLS." }));
      
      const targetY = document.documentElement.scrollHeight - window.innerHeight;
      const startY = window.scrollY;
      const duration = 12000; // 12 seconds tour
      const startTime = performance.now();
      let frameId;
      
      const scrollStep = (timestamp) => {
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const ease = progress < 0.5 
          ? 2 * progress * progress 
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
          
        const nextY = startY + (targetY - startY) * ease;
        window.scrollTo(0, nextY);
        
        if (progress < 1) {
          frameId = requestAnimationFrame(scrollStep);
        } else {
          setIsAutopilot(false);
          window.dispatchEvent(new CustomEvent("sys-log", { detail: "AUTOPILOT: FLIGHT DECK TOUR COMPLETED." }));
        }
      };
      
      frameId = requestAnimationFrame(scrollStep);
      
      const disengage = () => {
        cancelAnimationFrame(frameId);
        setIsAutopilot(false);
        window.removeEventListener("wheel", disengage);
        window.removeEventListener("touchmove", disengage);
        window.dispatchEvent(new CustomEvent("sys-log", { detail: "AUTOPILOT DISENGAGED (CONTROL OVERRIDE)" }));
      };
      
      window.addEventListener("wheel", disengage, { once: true });
      window.addEventListener("touchmove", disengage, { once: true });
    };

    window.addEventListener("sys-takeoff", handleTakeoff);
    window.addEventListener("sys-autopilot", handleAutopilot);
    return () => {
      window.removeEventListener("sys-takeoff", handleTakeoff);
      window.removeEventListener("sys-autopilot", handleAutopilot);
    };
  }, [altitude]);

  const navItems = [
    { label: "01 // DEPARTURE", id: "hero" },
    { label: "02 // PILOT BIO", id: "about" },
    { label: "03 // GLASS COCKPIT", id: "skills" },
    { label: "04 // RADAR SCREEN", id: "projects" },
    { label: "05 // WAYPOINTS", id: "experience" },
    { label: "06 // CLEARANCE", id: "contact" }
  ];

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-aviation-cyan/15 px-4 md:px-8 py-3 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Side: CallSign & Indicator */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-9 h-9 border border-aviation-cyan/30 rounded bg-aviation-slate/60">
            <Plane className="w-5 h-5 text-aviation-cyan animate-pulse" />
            <div className={`absolute top-0 right-0 w-2.5 h-2.5 rounded-full border border-aviation-bg pulse-target ${isAutopilot ? "bg-aviation-orange" : "bg-aviation-emerald"}`} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs text-slate-400 font-semibold tracking-wider">CALL SIGN:</span>
              <span className="font-mono text-sm text-aviation-cyan font-bold tracking-widest text-glow-cyan">
                {portfolioData.profile.callSign}
              </span>
            </div>
            <div className={`text-[10px] font-mono flex items-center gap-1 ${isAutopilot ? "text-aviation-orange" : "text-aviation-emerald"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isAutopilot ? "bg-aviation-orange animate-ping" : "bg-aviation-emerald animate-pulse"}`} />
              {isAutopilot ? "AUTOPILOT: ENGAGED" : "TRANSPONDER: TX ACTIVE"}
            </div>
          </div>
        </div>

        {/* Center: Desktop Navigation links */}
        <div className="hidden lg:flex items-center gap-6 font-mono text-[11px] font-semibold tracking-widest">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 rounded border transition-all duration-300 ${
                activeSection === item.id
                  ? "border-aviation-cyan/40 bg-aviation-cyan/10 text-aviation-cyan text-glow-cyan"
                  : "border-transparent text-slate-400 hover:text-white hover:border-slate-700/60 hover:bg-slate-800/20"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Side: Telemetry HUD (Altitude, UTC clock, and status) */}
        <div className="hidden md:flex items-center gap-6 font-mono text-right text-xs">
          {/* Scroll altitude tracker */}
          <div className="border-r border-slate-800/80 pr-6">
            <div className="text-[10px] text-slate-500 font-semibold">ALTITUDE</div>
            <div className="text-aviation-cyan font-bold text-sm tracking-wider tabular-nums">
              {altitude.toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">FT</span>
            </div>
          </div>

          {/* Heading */}
          <div className="border-r border-slate-800/80 pr-6">
            <div className="text-[10px] text-slate-500 font-semibold">HEADING</div>
            <div className="text-white font-bold text-sm tracking-wider">
              {270 + Math.floor((altitude % 900) / 10)}° <span className="text-[10px] text-slate-400 font-normal">W</span>
            </div>
          </div>

          {/* UTC Clock */}
          <div>
            <div className="text-[10px] text-slate-500 font-semibold">SYSTEM TIME</div>
            <div className="text-aviation-emerald font-bold tracking-widest tabular-nums">
              {currentTime}
            </div>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <div className="text-right font-mono text-[10px] text-slate-400 md:hidden">
            <div className="text-aviation-cyan font-bold tracking-wider">{altitude.toLocaleString()} FT</div>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 border border-slate-800 rounded bg-slate-900/40 text-aviation-cyan"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="lg:hidden mt-3 p-4 glass-panel border border-aviation-cyan/20 rounded-lg flex flex-col gap-3 font-mono text-xs">
          <div className="grid grid-cols-2 gap-2 mb-2 pb-2 border-b border-slate-800/60 text-[10px] text-slate-400 text-center">
            <div>
              <span className="block text-slate-500">ALTITUDE</span>
              <span className="font-bold text-aviation-cyan">{altitude.toLocaleString()} FT</span>
            </div>
            <div>
              <span className="block text-slate-500">SYSTEM TIME</span>
              <span className="font-bold text-aviation-emerald">{currentTime}</span>
            </div>
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full py-2.5 px-4 text-left rounded border transition-all ${
                activeSection === item.id
                  ? "border-aviation-cyan/40 bg-aviation-cyan/10 text-aviation-cyan"
                  : "border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
