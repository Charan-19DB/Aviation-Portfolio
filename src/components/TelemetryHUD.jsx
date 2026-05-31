import React, { useState, useEffect } from "react";
import { Terminal, Cpu, HardDrive, RefreshCw, X } from "lucide-react";

export default function TelemetryHUD() {
  const [logs, setLogs] = useState([
    "SYS INITIALIZED: ALL SYSTEM CHECK OK",
    "COMM LINK: ESTABLISHED ON 121.5MHZ",
    "AUTOPILOT: READY FOR TAKEOFF",
    "NAV MATRIX: CALIBRATED (LAT/LONG IN SYNC)",
  ]);
  const [cpu, setCpu] = useState(18);
  const [ram, setRam] = useState(42);
  const [commandInput, setCommandInput] = useState("");
  const [activeTheme, setActiveTheme] = useState("cyan");
  const [isMinimized, setIsMinimized] = useState(false);

  const logPool = [
    "REDIS CACHE: COMPRESSED TRANSITS (LATENCY -12ms)",
    "DB CONN: ROTATING ACTIVE POOLS",
    "AUTOPILOT: CORRELATING PATH TO ROUTE HUB-02",
    "GC SPEED TEST: 98.4MBPS NOMINAL FLIGHT SPEED",
    "AVIONICS COMPILER: VITE COMPILATION NOMINAL",
    "HUD RESOLUTION: HDPI ADAPTIVE OVERLAY ACTIVE",
    "AI COMPUTE CORES: TEMPERATURE 42°C (STABLE)",
    "API GATEWAY: 200 OK ON ROUTE '/clearance'",
    "FLUTTER MANIFEST: RE-INDEXING CROSS-PLATFORM STATE",
    "SECURITY transponder: TOKEN INJECTION BLOCK OK",
  ];

  const addLog = (message) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    setLogs((prev) => [`[${timeStr}] ${message}`, ...prev.slice(0, 5)]);
  };

  useEffect(() => {
    // Scroll logs interval
    const interval = setInterval(() => {
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
      addLog(randomLog);
      
      // Slightly fluctuate CPU & RAM
      setCpu(Math.floor(15 + Math.random() * 25));
      setRam(Math.floor(38 + Math.random() * 8));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Listen for system log events and theme change notifications
  useEffect(() => {
    const handleSystemLog = (e) => {
      if (e.detail) {
        addLog(e.detail);
      }
    };
    
    const handleThemeChanged = (e) => {
      if (e.detail) {
        setActiveTheme(e.detail);
      }
    };

    window.addEventListener("sys-log", handleSystemLog);
    window.addEventListener("sys-theme-changed", handleThemeChanged);
    return () => {
      window.removeEventListener("sys-log", handleSystemLog);
      window.removeEventListener("sys-theme-changed", handleThemeChanged);
    };
  }, []);

  const applyTheme = (themeName) => {
    const root = document.documentElement;
    if (themeName === "cyan") {
      root.style.setProperty("--color-aviation-bg", "#030712");
      root.style.setProperty("--color-aviation-slate", "#0b1528");
      root.style.setProperty("--color-aviation-slate-light", "#162544");
      root.style.setProperty("--color-aviation-cyan", "#06b6d4");
      root.style.setProperty("--color-aviation-cyan-light", "#67e8f9");
      root.style.setProperty("--color-aviation-blue", "#2563eb");
      root.style.setProperty("--color-aviation-blue-light", "#60a5fa");
    } else if (themeName === "amber") {
      root.style.setProperty("--color-aviation-bg", "#0a0601");
      root.style.setProperty("--color-aviation-slate", "#201205");
      root.style.setProperty("--color-aviation-slate-light", "#381e0a");
      root.style.setProperty("--color-aviation-cyan", "#f97316");
      root.style.setProperty("--color-aviation-cyan-light", "#fed7aa");
      root.style.setProperty("--color-aviation-blue", "#ea580c");
      root.style.setProperty("--color-aviation-blue-light", "#facc15");
    } else if (themeName === "green") {
      root.style.setProperty("--color-aviation-bg", "#010804");
      root.style.setProperty("--color-aviation-slate", "#052012");
      root.style.setProperty("--color-aviation-slate-light", "#0a3820");
      root.style.setProperty("--color-aviation-cyan", "#10b981");
      root.style.setProperty("--color-aviation-cyan-light", "#a7f3d0");
      root.style.setProperty("--color-aviation-blue", "#047857");
      root.style.setProperty("--color-aviation-blue-light", "#34d399");
    } else if (themeName === "red") {
      root.style.setProperty("--color-aviation-bg", "#090101");
      root.style.setProperty("--color-aviation-slate", "#250505");
      root.style.setProperty("--color-aviation-slate-light", "#440b0b");
      root.style.setProperty("--color-aviation-cyan", "#ef4444");
      root.style.setProperty("--color-aviation-cyan-light", "#fca5a5");
      root.style.setProperty("--color-aviation-blue", "#dc2626");
      root.style.setProperty("--color-aviation-blue-light", "#f87171");
    }
    setActiveTheme(themeName);
    window.dispatchEvent(new CustomEvent("sys-theme-changed", { detail: themeName }));
  };

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = commandInput.trim().toLowerCase();
    if (!cmd) return;

    addLog(`CMD: ${cmd.toUpperCase()}`);
    setCommandInput("");

    if (cmd === "help") {
      addLog("COMMAND DIRECTIVES:");
      addLog("  help      - DISPLAY MANUAL");
      addLog("  clear     - WIPE CONSOLE LOGS");
      addLog("  status    - RUN COMPONENT DIAGNOSTICS");
      addLog("  takeoff   - ENGAGE POWER CLIMB TO 35,000 FT");
      addLog("  autopilot - TOGGLE AUTOPILOT NAVIGATION");
      addLog("  theme <x> - SET THEME: cyan | amber | green | red");
      addLog("  crt       - TOGGLE RETRO CRT SCANLINES");
    } else if (cmd === "clear") {
      setLogs([]);
    } else if (cmd === "status") {
      addLog("DIAGNOSTIC SEQUENCE INITIALIZED...");
      setTimeout(() => addLog("AVIONICS BUS: ONLINE"), 150);
      setTimeout(() => addLog("RADAR SCOPE: ACTIVE"), 300);
      setTimeout(() => addLog("ENGINE TRANSLATION: STABLE"), 450);
      setTimeout(() => {
        addLog("SYSTEM CHECK: 100% NOMINAL");
        window.dispatchEvent(new CustomEvent("sys-diagnose-flash"));
      }, 600);
    } else if (cmd === "takeoff") {
      addLog("INITIATING TAKEOFF PROTOCOLS...");
      window.dispatchEvent(new CustomEvent("sys-takeoff"));
    } else if (cmd === "autopilot") {
      addLog("AUTOPILOT TOUR ENGAGED...");
      window.dispatchEvent(new CustomEvent("sys-autopilot"));
    } else if (cmd.startsWith("theme ")) {
      const targetTheme = cmd.replace("theme ", "").trim();
      if (["cyan", "amber", "green", "red"].includes(targetTheme)) {
        applyTheme(targetTheme);
        addLog(`THEME ACQUIRED: ${targetTheme.toUpperCase()}`);
      } else {
        addLog("ERR: INVALID THEME. USE: cyan | amber | green | red");
      }
    } else if (cmd === "crt") {
      window.dispatchEvent(new CustomEvent("sys-crt-toggle"));
      addLog("CRT FILTERS MODULATED.");
    } else {
      addLog(`ERR: UNKNOWN COMMAND '${cmd.toUpperCase()}'`);
    }
  };

  if (isMinimized) {
    return (
      <button 
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-6 left-6 z-40 hidden xl:flex items-center gap-2 glass-panel border border-aviation-cyan/30 rounded-full px-4 py-2 font-mono text-[9px] text-aviation-cyan hover:text-white hover:border-aviation-cyan/50 hover:bg-aviation-cyan/5 cursor-pointer transition-all duration-300 shadow-xl select-none"
      >
        <Terminal className="w-3.5 h-3.5 animate-pulse" />
        <span className="font-bold tracking-wider uppercase">SYS MONITOR HUD</span>
        <span className="w-1.5 h-1.5 rounded-full bg-aviation-emerald animate-ping" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden xl:flex flex-col w-72 glass-panel border border-aviation-cyan/20 rounded p-4 font-mono text-[10px] text-slate-300 shadow-2xl select-none">
      
      {/* HUD Header */}
      <div className="flex items-center justify-between border-b border-aviation-cyan/15 pb-2 mb-3">
        <div className="flex items-center gap-1.5 font-bold text-aviation-cyan tracking-wider">
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span>SYS MONITOR: v5.0</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[8px] px-1 border border-aviation-cyan/30 text-aviation-cyan rounded">
            THEME: {activeTheme.toUpperCase()}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-aviation-emerald animate-ping" />
          <button 
            onClick={() => setIsMinimized(true)}
            className="ml-1 p-0.5 hover:bg-slate-800/40 rounded cursor-pointer text-slate-500 hover:text-aviation-cyan transition-colors"
            title="Minimize Monitor"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="flex flex-col gap-2 mb-3">
        {/* CPU */}
        <div>
          <div className="flex justify-between mb-1 font-semibold text-slate-400">
            <span className="flex items-center gap-1">
              <Cpu className="w-3 h-3 text-aviation-cyan" /> CPU CORES
            </span>
            <span className="text-aviation-cyan">{cpu}%</span>
          </div>
          <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
            <div 
              className="h-full bg-aviation-cyan transition-all duration-500 ease-out"
              style={{ width: `${cpu}%` }}
            />
          </div>
        </div>

        {/* RAM */}
        <div>
          <div className="flex justify-between mb-1 font-semibold text-slate-400">
            <span className="flex items-center gap-1">
              <HardDrive className="w-3 h-3 text-aviation-blue" /> ENGINE RAM
            </span>
            <span className="text-aviation-blue-light">{ram}%</span>
          </div>
          <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
            <div 
              className="h-full bg-aviation-blue transition-all duration-500 ease-out"
              style={{ width: `${ram}%` }}
            />
          </div>
        </div>
      </div>

      {/* Rolling System Logs */}
      <div className="mb-3">
        <div className="text-slate-500 font-bold mb-1 tracking-wider flex items-center justify-between">
          <span>EVENT LOGS</span>
          <RefreshCw className="w-2.5 h-2.5 animate-spin" />
        </div>
        <div className="flex flex-col gap-1 max-h-[95px] overflow-hidden opacity-80 leading-normal border border-slate-900/60 bg-slate-950/20 p-1.5 rounded">
          {logs.map((log, idx) => (
            <div 
              key={idx} 
              className={`truncate transition-all duration-500 ${
                idx === 0 
                  ? "text-aviation-cyan font-semibold text-[10.5px]" 
                  : "text-slate-400"
              }`}
            >
              {log.startsWith("[") ? log : `[${new Date().toTimeString().split(" ")[0]}] ${log}`}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Deck Command Form */}
      <div className="border-t border-aviation-cyan/15 pt-2">
        <form onSubmit={handleCommandSubmit} className="flex gap-1.5 items-center">
          <span className="text-aviation-cyan font-bold animate-pulse text-[11px] select-none">&gt;</span>
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="TYPE COMMAND (e.g. 'help')..."
            className="flex-1 bg-slate-950 border border-slate-900 focus:border-aviation-cyan/40 text-[9.5px] px-2 py-1 rounded text-white focus:outline-none placeholder-slate-600 font-mono tracking-wide"
          />
        </form>
      </div>
      
    </div>
  );
}

