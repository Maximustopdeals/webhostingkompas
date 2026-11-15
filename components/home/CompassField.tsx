"use client";

import { useRef, useState } from "react";

export function CompassField() {
  const [angle, setAngle] = useState(28);
  const frame = useRef<HTMLDivElement>(null);

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = frame.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    setAngle(Math.atan2(y, x) * (180 / Math.PI) + 90);
  }

  return (
    <div ref={frame} onPointerMove={onPointerMove} onPointerLeave={() => setAngle(28)} className="compass-grid relative min-h-[390px] overflow-hidden bg-primary text-white sm:min-h-[500px] lg:min-h-[590px]" aria-hidden="true">
      <div className="absolute left-6 top-6 flex items-center gap-2 font-heading text-[0.68rem] font-bold uppercase tracking-[0.18em] text-blue-100 sm:left-8 sm:top-8">
        <span className="size-1.5 rounded-full bg-accent" />
        Jouw route naar passende hosting
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative size-[290px] sm:size-[380px] lg:size-[420px]">
          <svg viewBox="0 0 440 440" className="size-full overflow-visible">
            <circle cx="220" cy="220" r="172" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1" />
            <circle cx="220" cy="220" r="112" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1" strokeDasharray="2 8" />
            {Array.from({ length: 36 }).map((_, index) => {
              const rotation = index * 10;
              const major = index % 3 === 0;
              return <line key={rotation} x1="220" y1={major ? 37 : 42} x2="220" y2={major ? 54 : 50} stroke={major ? "#20A779" : "rgba(255,255,255,.45)"} strokeWidth={major ? 2 : 1} transform={`rotate(${rotation} 220 220)`} />;
            })}
            <text x="220" y="27" textAnchor="middle" fill="rgba(255,255,255,.75)" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="700">RICHTING</text>
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "220px 220px", transition: "transform 220ms ease-out" }}>
              <path d="M220 91 241 220 220 204 199 220Z" fill="#20A779" />
              <path d="M220 349 199 220 220 236 241 220Z" fill="rgba(255,255,255,.3)" />
              <circle cx="220" cy="220" r="10" fill="#142B45" stroke="#fff" strokeWidth="2" />
              <circle cx="220" cy="220" r="3" fill="#20A779" />
            </g>
          </svg>
          <span className="absolute left-0 top-1/2 -translate-y-1/2 font-heading text-xs font-semibold text-blue-100">Kosten</span>
          <span className="absolute right-0 top-1/2 -translate-y-1/2 font-heading text-xs font-semibold text-blue-100">Support</span>
          <span className="absolute left-1/2 top-14 -translate-x-1/2 font-heading text-xs font-semibold text-blue-100">Snelheid</span>
          <span className="absolute bottom-14 left-1/2 -translate-x-1/2 font-heading text-xs font-semibold text-blue-100">Veiligheid</span>
        </div>
      </div>
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 border-t border-white/20 pt-5 sm:bottom-8 sm:left-8 sm:right-8">
        <p className="max-w-[15rem] font-heading text-lg font-medium leading-6 tracking-[-0.025em] sm:text-xl">Niet de meeste opties.<br />Wel de juiste afweging.</p>
        <p className="font-heading text-xs uppercase tracking-[0.14em] text-blue-100">HK / NL</p>
      </div>
    </div>
  );
}
