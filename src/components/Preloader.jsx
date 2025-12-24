import React, { useEffect, useState } from 'react';

const Preloader = ({ onFinish }) => {
  const [count, setCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Brzinski counter od 0 do 100
    const duration = 2000; // 2 sekunde
    const interval = 20;
    const steps = duration / interval;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setCount((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsFinished(true), 500); // Kratka pauza na 100%
          setTimeout(onFinish, 1500); // Pozovi onFinish nakon animacije izlaza
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#111] transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isFinished ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Background Grid Lines (Architectural feel) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{
            backgroundImage: `
              linear-gradient(to right, #ffffff 1px, transparent 1px),
              linear-gradient(to bottom, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Main Title Animation */}
        <div className="overflow-hidden mb-4">
          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-transparent stroke-text animate-pulse">
            TEHNOPLAN
          </h1>
        </div>

        {/* Counter and Loading Line */}
        <div className="w-64 md:w-96">
          <div className="flex justify-between text-xs font-mono text-white/50 mb-2 uppercase tracking-widest">
            <span>Loading</span>
            <span>{Math.round(count)}%</span>
          </div>
          
          <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-white transition-all duration-100 ease-out"
              style={{ width: `${count}%` }}
            />
          </div>
          
          <div className="flex justify-between text-[10px] text-white/30 mt-2 font-mono uppercase">
             <span>Structural Engineering</span>
             <span>Est. 2013</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.8);
          color: transparent;
        }
      `}</style>
    </div>
  );
};

export default Preloader;
