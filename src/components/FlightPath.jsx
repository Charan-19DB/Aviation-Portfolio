import React, { useEffect, useRef } from "react";
import { Compass } from "lucide-react";

export default function FlightPath({ 
  width = 600, 
  height = 200, 
  startX = 50, 
  startY = 150, 
  endX = 550, 
  endY = 50, 
  fromName = "SFO", 
  toName = "LHR", 
  active = true 
}) {
  const pathRef = useRef(null);
  const planeRef = useRef(null);

  // Define control point for quadratic bezier curve (gives a nice arch)
  const controlX = (startX + endX) / 2;
  const controlY = Math.min(startY, endY) - 60; // arch upwards

  const pathD = `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;

  useEffect(() => {
    if (!pathRef.current || !planeRef.current || !active) return;

    const path = pathRef.current;
    const plane = planeRef.current;
    const pathLength = path.getTotalLength();

    // Reset dasharray
    path.style.strokeDasharray = pathLength;
    path.style.strokeDashoffset = pathLength;

    let startTime = null;
    const duration = 6000; // 6 seconds loop

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Map progress to dash offset (draw line)
      path.style.strokeDashoffset = pathLength * (1 - progress);

      // Position airplane
      const point = path.getPointAtLength(progress * pathLength);
      
      // Calculate angle of tangent to rotate the airplane correctly
      // We take a point slightly ahead or behind to compute slope
      const delta = 1;
      const pointAhead = path.getPointAtLength(Math.min((progress + 0.005) * pathLength, pathLength));
      const angle = Math.atan2(pointAhead.y - point.y, pointAhead.x - point.x) * (180 / Math.PI);

      plane.style.transform = `translate(${point.x}px, ${point.y}px) rotate(${angle}deg)`;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Restart animation after a delay
        setTimeout(() => {
          startTime = null;
          requestAnimationFrame(animate);
        }, 1500);
      }
    }

    requestAnimationFrame(animate);
  }, [startX, startY, endX, endY, active]);

  return (
    <div className="relative w-full overflow-hidden select-none font-mono text-[10px]" style={{ height: `${height}px` }}>
      <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        {/* Gradients */}
        <defs>
          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <stop offset="0%" stopColor="#06b6d4" />
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Dynamic Curved Path Background (Faded solid) */}
        <path 
          d={pathD} 
          fill="none" 
          stroke="rgba(30, 41, 59, 0.4)" 
          strokeWidth="1.5" 
        />

        {/* Animated Curved Path */}
        <path 
          ref={pathRef}
          d={pathD} 
          fill="none" 
          stroke="url(#routeGradient)" 
          strokeWidth="1.5" 
          strokeLinecap="round"
        />

        {/* Glowing Airport Hub Circles */}
        {/* Start Hub */}
        <circle cx={startX} cy={startY} r="4" fill="#2563eb" />
        <circle cx={startX} cy={startY} r="8" fill="none" stroke="#2563eb" strokeWidth="1" className="animate-ping" style={{ animationDuration: "3s" }} />
        
        {/* End Hub */}
        <circle cx={endX} cy={endY} r="4" fill="#10b981" />
        <circle cx={endX} cy={endY} r="8" fill="none" stroke="#10b981" strokeWidth="1" className="animate-ping" style={{ animationDuration: "3s" }} />

        {/* Labels */}
        <text x={startX - 15} y={startY + 20} fill="#60a5fa" fontWeight="bold">{fromName}</text>
        <text x={endX - 15} y={endY - 12} fill="#34d399" fontWeight="bold">{toName}</text>

        {/* Vector Airplane Icon (drawn in-line as an SVG group) */}
        <g ref={planeRef} className="origin-center" style={{ transform: `translate(${startX}px, ${startY}px)` }}>
          <circle r="6" fill="#030712" stroke="#06b6d4" strokeWidth="1" />
          {/* Plane silhouette */}
          <path 
            d="M -4,0 L -2,-1 L 1,-4 L 2,-4 L 0,-1 L 3,-1 L 4,-2 L 5,-2 L 4,0 L 5,2 L 4,2 L 3,1 L 0,1 L 2,4 L 1,4 L -2,1 L -4,0 Z" 
            fill="#06b6d4" 
            transform="scale(1.2)"
          />
        </g>
      </svg>
    </div>
  );
}
