import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { triggerHaptic } from '../utils/haptics';

interface GlossyButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'lime' | 'glass';
  className?: string;
  ariaLabel?: string;
}

export function GlossyButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'lime',
  className = '',
  ariaLabel,
}: GlossyButtonProps) {
  const prefersReduced = useReducedMotion();

  const handleClick = () => {
    if (disabled) return;
    triggerHaptic(10);
    onClick?.();
  };

  if (variant === 'glass') {
    return (
      <motion.button
        type={type}
        disabled={disabled}
        aria-label={ariaLabel}
        onClick={handleClick}
        whileTap={prefersReduced || disabled ? undefined : { y: 2, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 520, damping: 24 }}
        className={`relative min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold text-white border border-white/15 bg-white/[0.07] backdrop-blur-md hover:border-[#C6FF00]/45 hover:bg-white/[0.11] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={handleClick}
      whileTap={
        prefersReduced || disabled
          ? undefined
          : {
              y: 3,
              scale: 0.985,
              boxShadow: '0 1px 0 #7da300, 0 4px 16px rgba(198,255,0,0.35)',
            }
      }
      transition={{ type: 'spring', stiffness: 600, damping: 22 }}
      style={{
        boxShadow: disabled
          ? 'none'
          : '0 4px 0 #7da300, 0 10px 28px rgba(198,255,0,0.28)',
      }}
      className={`relative min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm sm:text-base font-black text-[#050505] bg-gradient-to-b from-[#d8ff4d] via-[#C6FF00] to-[#b0e600] border border-[#e3ff7a]/60 whitespace-nowrap shrink-0 cursor-pointer select-none disabled:opacity-45 disabled:grayscale disabled:cursor-not-allowed ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0.5 h-1/3 rounded-full bg-gradient-to-b from-white/45 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
