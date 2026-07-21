import React, { useEffect, useState } from 'react';

export default function SkyBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 28;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* Real Atmospheric Blue Sky Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F59C7] via-[#247BE5] via-50% to-[#7DC0FD]" />

      {/* Volumetric Sun Ray & Atmospheric Glow Light Beam */}
      <div className="absolute -top-48 right-1/4 w-[800px] h-[800px] bg-sky-100/35 rounded-full blur-[140px] pointer-events-none" />

      {/* Layer 1: Background Distant Cloud Haze */}
      <div 
        className="absolute inset-0 transition-transform duration-1000 ease-out"
        style={{ transform: `translate3d(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px, 0)` }}
      >
        <div className="absolute top-[4%] -left-[400px] w-[900px] h-[300px] cloud-shape-1 opacity-65 animate-cloud-drift-1" />
        <div className="absolute top-[38%] -left-[550px] w-[1100px] h-[360px] cloud-shape-2 opacity-55 animate-cloud-drift-2" style={{ animationDelay: '-18s' }} />
      </div>

      {/* Layer 2: Mid-Distance Volumetric Clouds */}
      <div 
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px, 0)` }}
      >
        <div className="absolute top-[14%] -left-[450px] w-[800px] h-[260px] cloud-shape-2 opacity-85 animate-cloud-drift-2" style={{ animationDelay: '-10s' }} />
        <div className="absolute top-[62%] -left-[350px] w-[950px] h-[320px] cloud-shape-1 opacity-75 animate-cloud-drift-3" style={{ animationDelay: '-22s' }} />
      </div>

      {/* Layer 3: Foreground Atmospheric Clouds */}
      <div 
        className="absolute inset-0 transition-transform duration-400 ease-out"
        style={{ transform: `translate3d(${mousePos.x * 1.0}px, ${mousePos.y * 1.0}px, 0)` }}
      >
        <div className="absolute top-[1%] -left-[300px] w-[600px] h-[220px] cloud-shape-1 opacity-90 animate-cloud-drift-3" style={{ animationDelay: '-4s' }} />
        <div className="absolute top-[48%] -left-[500px] w-[1000px] h-[350px] cloud-shape-2 opacity-80 animate-cloud-drift-1" style={{ animationDelay: '-30s' }} />
      </div>

    </div>
  );
}
