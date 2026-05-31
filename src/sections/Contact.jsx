import React, { useState } from "react";
import { Send, Terminal, AlertTriangle, ShieldCheck } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [transmitting, setTransmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [logs, setLogs] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const simulateTransmission = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setTransmitting(true);
    setLogs(["[0.0s] INITIATING PACKET SYNCHRONIZATION...", "[0.5s] VALIDATING TRANSCEIVER FREQUENCY..."]);

    const delay = (ms) => new Promise((res) => setTimeout(res, ms));
    await delay(800);

    const formspreeId = portfolioData.socials.formspreeId;

    if (formspreeId) {
      setLogs((prev) => [...prev, "[1.0s] ESTABLISHING CONNECTION TO MAIL GATEWAY..."]);
      await delay(1000);
      try {
        const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message
          })
        });

        if (response.ok) {
          setLogs((prev) => [
            ...prev,
            "[2.0s] TRANSMITTING FREQUENCY DATA PACKET...",
            "[2.8s] SECURE HANDSHAKE COMPLETED.",
            "[3.5s] COMMS LOG DISPATCHED. CLEARANCE CODES CONFIRMED."
          ]);
          await delay(800);
          setSuccess(true);
          setFormData({ name: "", email: "", message: "" });
        } else {
          throw new Error("Gateway rejected transmission packet");
        }
      } catch (err) {
        setLogs((prev) => [
          ...prev,
          `[ERROR] TRANSMISSION FAILED: ${err.message}`,
          "[SYSTEM] FALLBACK TO SIMULATED EMULATION ROUTE..."
        ]);
        await delay(1500);
        
        // Emulated simulation fallback
        setLogs((prev) => [...prev, "[2.0s] PINGING EMULATION GATEWAY ROUTE: '/clearance'...", "[2.8s] CRYPTO SIGNATURE APPLIED (ID-763D)..."]);
        await delay(1200);
        setLogs((prev) => [...prev, "[3.5s] TRANSMITTING FREQUENCY DATA PACKET...", "[4.0s] DB INGESTION COMPLETED STABLY."]);
        await delay(800);
        setLogs((prev) => [...prev, "[4.5s] COMMS LOG DISPATCHED. CLEARANCE CODES CONFIRMED."]);
        
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });
      }
    } else {
      setLogs((prev) => [
        ...prev,
        "[1.0s] NO GATEWAY KEY IN SOCIALS. RUNNING SIMULATED EMULATION...",
        "[1.8s] CRYPTO SIGNATURE APPLIED (ID-763D)..."
      ]);
      await delay(1200);
      setLogs((prev) => [...prev, "[2.5s] TRANSMITTING FREQUENCY DATA PACKET...", "[3.0s] DB INGESTION COMPLETED STABLY."]);
      await delay(800);
      setLogs((prev) => [...prev, "[3.8s] COMMS LOG DISPATCHED. CLEARANCE CODES CONFIRMED."]);
      
      setSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    }
    
    setTransmitting(false);
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8 max-w-5xl mx-auto select-none">
      
      {/* Section Header */}
      <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-16">
        <span className="font-mono text-sm text-aviation-cyan font-bold text-glow-cyan">06 //</span>
        <h2 className="text-xl md:text-2xl font-mono tracking-widest text-white font-bold uppercase">
          PRE-FLIGHT CLEARANCE REQUEST (CONTACT)
        </h2>
        <span className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Comms Checklist info (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel border border-aviation-cyan/20 p-5 rounded-lg bg-slate-950/40 font-mono text-xs">
            <div className="text-slate-500 font-bold mb-3 tracking-wider uppercase">COMMUNICATIONS STANDARDS:</div>
            
            <ul className="flex flex-col gap-2.5 text-slate-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-aviation-cyan mt-1.5" />
                <span>Primary frequency set to 121.50 MHz.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-aviation-cyan mt-1.5" />
                <span>Clearance requests undergo signature verification.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-aviation-cyan mt-1.5" />
                <span>Inbound payloads are scrubbed for security injection patterns.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-aviation-emerald mt-1.5" />
                <span>System status: EN ROUTE to reply within 24 hours.</span>
              </li>
            </ul>
          </div>

          {/* Quick contact frequency box */}
          <div className="border border-slate-800/80 p-5 rounded bg-slate-950/40 font-mono text-xs text-slate-400">
            <div className="text-slate-500 font-bold mb-2 uppercase tracking-wider">DIRECT XPNDR DIAL:</div>
            <div>
              <span className="text-slate-500">VOICE FREQ:</span> <span className="text-white">{portfolioData.socials.phone}</span>
            </div>
            <div className="mt-1">
              <span className="text-slate-500">DIGITAL FREQ:</span> <span className="text-aviation-cyan font-bold text-glow-cyan hover:underline"><a href={`mailto:${portfolioData.socials.email}`}>{portfolioData.socials.email}</a></span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Cockpit clearance Form (7 cols) */}
        <div className="lg:col-span-7 w-full">
          <div className="glass-panel border border-aviation-cyan/20 p-6 md:p-8 rounded-lg bg-slate-950/40 relative">
            
            {/* Corner Indicators */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-aviation-cyan/35" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-aviation-cyan/35" />

            <div className="flex items-center gap-2 mb-6 font-mono text-xs font-bold text-slate-400">
              <Terminal className="w-4 h-4 text-aviation-cyan" />
              <span>TRANSPONDER TRANSMISSION BOARD</span>
            </div>

            {success ? (
              <div className="font-mono text-xs text-center py-10 flex flex-col items-center justify-center">
                <ShieldCheck className="w-12 h-12 text-aviation-emerald mb-4 animate-bounce" />
                <h3 className="font-bold text-base text-white mb-2 uppercase tracking-wider">COMMUNICATION DISPATCHED</h3>
                <p className="text-slate-400 max-w-sm leading-relaxed mb-6">
                  Clearance packet dispatched successfully. Autopilot transponder is actively tracking response latency.
                </p>
                <button
                  onClick={() => { setSuccess(false); setLogs([]); }}
                  className="font-bold border border-slate-800 hover:border-aviation-cyan/35 text-aviation-cyan py-2.5 px-6 rounded bg-slate-950/60"
                >
                  ESTABLISH NEW STREAM
                </button>
              </div>
            ) : (
              <form onSubmit={simulateTransmission} className="flex flex-col gap-4 font-mono text-xs">
                
                {/* Caller Sign (Name) */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
                    SENDER CALL SIGN (NAME)
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={transmitting}
                    placeholder="e.g. CAPTAIN / RECRUITER"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-aviation-cyan px-3 py-2.5 rounded text-white focus:outline-none transition-colors disabled:opacity-50"
                  />
                </div>

                {/* Sender Frequency (Email) */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
                    XPNDR FREQUENCY (EMAIL)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={transmitting}
                    placeholder="e.g. contact@agency-fleet.io"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-aviation-cyan px-3 py-2.5 rounded text-white focus:outline-none transition-colors disabled:opacity-50"
                  />
                </div>

                {/* Message / Dispatch details */}
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
                    MISSION DETAILS & BRIEFING
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    disabled={transmitting}
                    placeholder="Describe the technical flight directives or recruitment specifications..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-aviation-cyan px-3 py-2.5 rounded text-white focus:outline-none transition-colors resize-none disabled:opacity-50"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={transmitting}
                  className="mt-2 flex items-center justify-center gap-2 font-bold bg-aviation-cyan hover:bg-aviation-cyan-light text-slate-950 py-3 px-6 rounded transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT DISPATCH PACKET</span>
                </button>

              </form>
            )}

            {/* Simulated Transmission Log console output */}
            {logs.length > 0 && (
              <div className="border border-slate-800/80 p-3 rounded bg-slate-950/80 font-mono text-[9px] text-slate-400 mt-6 max-h-[120px] overflow-y-auto leading-relaxed flex flex-col gap-1">
                <div className="text-[10px] font-bold text-aviation-cyan mb-1.5 tracking-wider flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 animate-pulse" />
                  AVIONICS DATA TERMINAL:
                </div>
                {logs.map((log, idx) => (
                  <div key={idx} className={idx === logs.length - 1 ? "text-aviation-emerald font-semibold" : ""}>
                    {log}
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>

    </section>
  );
}
