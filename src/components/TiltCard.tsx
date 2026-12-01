import { ReactNode, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  activeGlow?: boolean;
  breathe?: boolean;
  maxTilt?: number;
  onClick?: () => void;
}

export function TiltCard({
  children,
  className = '',
  activeGlow = false,
  breathe = true,
  maxTilt = 8,
  onClick,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const sheen = useMotionTemplate`radial-gradient(280px circle at ${pointerX}% ${pointerY}%, rgba(198,255,0,0.13), transparent 70%)`;

  const updateTilt = (clientX: number, clientY: number) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    pointerX.set(px * 100);
    pointerY.set(py * 100);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawRotateY.set((px - 0.5) * maxTilt * 2);
  };

  const resetTilt = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    pointerX.set(50);
    pointerY.set(50);
  };

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onPointerMove={(e) => updateTilt(e.clientX, e.clientY)}
      onPointerLeave={resetTilt}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updateTilt(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={resetTilt}
      style={
        prefersReduced
          ? undefined
          : {
              transformPerspective: 800,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative rounded-3xl transition-shadow duration-300 ${
        activeGlow ? 'glass-card-active' : 'glass-card'
      } ${breathe && !prefersReduced ? 'animate-breathe' : ''} ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: sheen }}
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-80"
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
