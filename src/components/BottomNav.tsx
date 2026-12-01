import { motion, useReducedMotion } from 'motion/react';
import { Activity, CalendarDays, Crown, Dumbbell, Home } from 'lucide-react';
import { TabId } from '../types';
import { triggerHaptic } from '../utils/haptics';

interface BottomNavProps {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'memberships', label: 'العضويات', icon: Crown },
  { id: 'trainers', label: 'المدربون', icon: Dumbbell },
  { id: 'schedule', label: 'الجدول', icon: CalendarDays },
  { id: 'bmi', label: 'BMI', icon: Activity },
];

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  const prefersReduced = useReducedMotion();

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-lg"
    >
      <div className="grid grid-cols-5 items-center rounded-3xl bg-[#0e0f0c]/85 backdrop-blur-xl border border-white/15 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.7)]">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.id === activeTab;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                triggerHaptic(10);
                onChange(item.id);
                window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
              }}
              aria-current={active ? 'page' : undefined}
              className={`relative min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active ? 'text-[#050505]' : 'text-white/65 hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="nav-blob"
                  transition={
                    prefersReduced
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 460, damping: 32 }
                  }
                  className="absolute inset-0 rounded-2xl bg-[#C6FF00] lime-glow"
                />
              )}
              <Icon className="relative z-10 h-4 w-4 sm:h-[18px] sm:w-[18px] stroke-[2.3]" />
              <span className="relative z-10 text-[10px] sm:text-[11px] font-black leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
