import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { WHOOP_RINGS } from '../data/gymData';
import { TiltCard } from './TiltCard';
import { CountUpNumber } from './CountUpNumber';

export function WhoopRings() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-50px' });
  const prefersReduced = useReducedMotion();

  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  return (
    <div ref={containerRef} className="grid grid-cols-3 gap-3 sm:gap-5">
      {WHOOP_RINGS.map((ring, idx) => {
        const dashOffset = circumference - (ring.value / 100) * circumference;

        return (
          <TiltCard
            key={ring.id}
            activeGlow={idx === 0}
            maxTilt={7}
            className="p-3.5 sm:p-5 text-center"
          >
            <div className="relative mx-auto flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center">
              <svg
                viewBox="0 0 96 96"
                className="h-full w-full -rotate-90 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <filter id={`lime-glow-${ring.id}`} x="-35%" y="-35%" width="170%" height="170%">
                    <feDropShadow
                      dx="0"
                      dy="0"
                      stdDeviation="3.5"
                      floodColor="#C6FF00"
                      floodOpacity="0.85"
                    />
                  </filter>
                </defs>
                {/* Track */}
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="7"
                />
                {/* Animated glowing stroke */}
                <motion.circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="#C6FF00"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{
                    strokeDashoffset: prefersReduced ? dashOffset : circumference,
                  }}
                  animate={
                    inView
                      ? { strokeDashoffset: dashOffset }
                      : { strokeDashoffset: circumference }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 1.35,
                    delay: prefersReduced ? 0 : idx * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  filter={`url(#lime-glow-${ring.id})`}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-xl sm:text-2xl font-black text-white tabular-nums leading-none">
                  <CountUpNumber target={ring.value} suffix="%" />
                </span>
              </div>
            </div>

            <h3 className="mt-2.5 font-display text-sm sm:text-base font-black text-white">
              {ring.label}
            </h3>
            <p className="mt-0.5 text-[11px] sm:text-xs text-white/60 leading-snug">
              {ring.subtitle}
            </p>
          </TiltCard>
        );
      })}
    </div>
  );
}
