import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, Clock, User } from 'lucide-react';
import { WEEK_DAYS, WEEKLY_SCHEDULE } from '../data/gymData';
import { WeekDay } from '../types';
import { TiltCard } from './TiltCard';
import { GlossyButton } from './GlossyButton';
import { triggerHaptic } from '../utils/haptics';
import { loadBookedClasses, toggleBookedClass } from '../utils/storage';

export function ScheduleScreen() {
  const prefersReduced = useReducedMotion();
  const [selectedDay, setSelectedDay] = useState<WeekDay>('السبت');
  const [bookedIds, setBookedIds] = useState<string[]>(() => loadBookedClasses());

  const daySessions = useMemo(
    () => WEEKLY_SCHEDULE.filter((s) => s.day === selectedDay),
    [selectedDay],
  );

  const handleToggleClass = (id: string) => {
    const updated = toggleBookedClass(id);
    setBookedIds(updated);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-[#C6FF00]">التدريب الجماعي</p>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-white">
          الجدول الأسبوعي للحصص
        </h1>
        <p className="text-sm text-white/65">
          اختر اليوم وسجّل مقعدك في الحصة المناسبة لمستواك.
        </p>
      </div>

      {/* Horizontal Day Selector */}
      <div
        role="tablist"
        aria-label="أيام الأسبوع"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {WEEK_DAYS.map((day) => {
          const active = day === selectedDay;
          return (
            <button
              key={day}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                triggerHaptic(10);
                setSelectedDay(day);
              }}
              className={`relative min-h-[44px] px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active ? 'text-[#050505]' : 'text-white/75 hover:text-white bg-white/[0.05] border border-white/10'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="schedule-day-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-2xl bg-[#C6FF00] lime-glow"
                />
              )}
              <span className="relative z-10">{day}</span>
            </button>
          );
        })}
      </div>

      {/* Sessions List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDay}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-3.5"
        >
          {daySessions.map((session, idx) => {
            const isRegistered = bookedIds.includes(session.id);

            return (
              <motion.div
                key={session.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
              >
                <TiltCard
                  activeGlow={isRegistered}
                  maxTilt={5}
                  className="p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#C6FF00] font-bold tabular-nums">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{session.time}</span>
                        <span aria-hidden="true" className="text-white/30">·</span>
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{session.day}</span>
                      </div>

                      <h2 className="font-display text-lg sm:text-xl font-black text-white">
                        {session.title}
                      </h2>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-[#C6FF00]" />
                          {session.trainerName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {session.isFull
                            ? 'العدد مكتمل بالكامل'
                            : `متبقي ${
                                isRegistered
                                  ? Math.max(session.spotsLeft - 1, 0)
                                  : session.spotsLeft
                              } من ${session.totalSpots} مقعد`}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {session.isFull ? (
                        <button
                          type="button"
                          disabled
                          className="min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-xs sm:text-sm font-black text-white/40 cursor-not-allowed whitespace-nowrap"
                        >
                          مكتمل
                        </button>
                      ) : (
                        <GlossyButton
                          variant={isRegistered ? 'glass' : 'lime'}
                          onClick={() => handleToggleClass(session.id)}
                          className="w-full sm:w-auto justify-center"
                        >
                          {isRegistered ? (
                            <>
                              <Check className="h-4 w-4 text-[#C6FF00]" />
                              <span>مسجّل ✓</span>
                            </>
                          ) : (
                            <span>سجل</span>
                          )}
                        </GlossyButton>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
