import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, CheckCircle2, Star } from 'lucide-react';
import { TRAINERS } from '../data/gymData';
import { Trainer, TrainerBooking } from '../types';
import { TiltCard } from './TiltCard';
import { SmartImage } from './SmartImage';
import { GlossyButton } from './GlossyButton';
import { addTrainerBooking, loadTrainerBookings } from '../utils/storage';

export function TrainersScreen() {
  const prefersReduced = useReducedMotion();
  const [bookings, setBookings] = useState<TrainerBooking[]>(() =>
    loadTrainerBookings(),
  );
  const [recentTrainer, setRecentTrainer] = useState<Trainer | null>(null);

  const handleBookSession = (trainer: Trainer) => {
    const newBooking: TrainerBooking = {
      id: `tb-${Date.now()}`,
      trainerId: trainer.id,
      trainerName: trainer.name,
      specialty: trainer.specialty,
      bookedAt: new Date().toISOString(),
    };
    const updated = addTrainerBooking(newBooking);
    setBookings(updated);
    setRecentTrainer(trainer);
  };

  const isBooked = (trainerId: string) =>
    bookings.some((b) => b.trainerId === trainerId);

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-[#C6FF00]">طاقم التدريب المعتمد</p>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-white">
          كباتن نادي قوة
        </h1>
        <p className="text-sm text-white/65">
          احجز حصة تقييم أو تدريب شخصي في التخصص الذي يناسب هدفك.
        </p>
      </div>

      {/* Confirmation Banner */}
      <AnimatePresence>
        {recentTrainer && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card-active rounded-2xl p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#C6FF00] shrink-0" />
              <div>
                <p className="text-sm font-black text-white">
                  تم تسجيل طلب حجز حصة مع {recentTrainer.name}
                </p>
                <p className="text-xs text-white/65">
                  تخصص {recentTrainer.specialty} · حجز تجريبي محفوظ على جهازك
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRecentTrainer(null)}
              className="min-h-[36px] px-3 text-xs font-bold text-[#C6FF00] cursor-pointer"
            >
              إغلاق
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {TRAINERS.map((trainer, idx) => {
          const booked = isBooked(trainer.id);
          return (
            <motion.div
              key={trainer.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
            >
              <TiltCard
                activeGlow={booked}
                maxTilt={7}
                className="overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative h-60 w-full overflow-hidden rounded-t-3xl">
                    <SmartImage
                      imageId={trainer.imageId}
                      alt={trainer.name}
                      className="h-full w-full"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080906] via-black/30 to-transparent" />

                    <div className="absolute bottom-3 right-4 left-4 flex items-end justify-between gap-2">
                      <div>
                        <span className="text-xs font-black text-[#C6FF00]">
                          {trainer.specialty}
                        </span>
                        <h2 className="font-display text-xl font-black text-white">
                          {trainer.name}
                        </h2>
                      </div>
                      <div className="flex items-center gap-1 rounded-xl bg-black/70 border border-white/15 px-2.5 py-1 text-xs font-black text-[#C6FF00] tabular-nums">
                        <Star className="h-3.5 w-3.5 fill-[#C6FF00]" />
                        <span>{trainer.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-white/75 tabular-nums">
                      <span className="inline-flex items-center gap-1.5 font-bold text-white">
                        <Award className="h-4 w-4 text-[#C6FF00]" />
                        خبرة {trainer.experienceYears} سنوات
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{trainer.sessionsCount.toLocaleString('en-US')} جلسة تدريبية</span>
                    </div>

                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                      {trainer.bio}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <GlossyButton
                    variant={booked ? 'glass' : 'lime'}
                    onClick={() => handleBookSession(trainer)}
                    className="w-full justify-center"
                  >
                    {booked ? 'تم حجز الحصة ✓ · احجز أخرى' : 'احجز حصة'}
                  </GlossyButton>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
