import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Clock,
  Flame,
  MapPin,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import {
  FACILITY_IMAGE_IDS,
  GYM_CLASSES,
  GYM_HOURS,
  GYM_STATS,
  MEMBER_REVIEWS,
  TRAINERS,
  TRANSFORMATIONS,
} from '../data/gymData';
import { TabId } from '../types';
import { HeroSection } from './HeroSection';
import { WhoopRings } from './WhoopRings';
import { CountUpNumber } from './CountUpNumber';
import { TiltCard } from './TiltCard';
import { SmartImage } from './SmartImage';
import { triggerHaptic } from '../utils/haptics';

interface HomeScreenProps {
  onNavigate: (tab: TabId) => void;
  onStartJoin: () => void;
}

function SectionHeading({
  kicker,
  title,
  actionLabel,
  onAction,
}: {
  kicker: string;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-end justify-between gap-4 mb-4"
    >
      <div>
        <p className="text-xs font-bold text-[#C6FF00]">{kicker}</p>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-0.5">
          {title}
        </h2>
      </div>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={() => {
            triggerHaptic(10);
            onAction();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#C6FF00] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{actionLabel}</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  );
}

export function HomeScreen({ onNavigate, onStartJoin }: HomeScreenProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-12 pb-6">
      {/* 1. 3D Hero */}
      <HeroSection
        onJoinClick={onStartJoin}
        onBmiClick={() => onNavigate('bmi')}
      />

      {/* 2. WHOOP-Style Rings */}
      <section aria-label="مؤشرات الأداء اليومي">
        <SectionHeading
          kicker="مقياس الأداء الحي"
          title="نبض أبطال قوة"
        />
        <WhoopRings />
      </section>

      {/* 3. Count-Up Stats */}
      <section aria-label="إحصائيات النادي">
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {GYM_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
            >
              <TiltCard maxTilt={6} className="p-4 sm:p-6 text-center">
                <div className="font-display text-2xl sm:text-4xl font-black text-[#C6FF00] lime-text-glow tabular-nums">
                  <CountUpNumber target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="mt-1.5 text-xs sm:text-sm font-bold text-white/75">
                  {stat.label}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Classes Slider (Photos + 3D Tilt) */}
      <section aria-label="الحصص التدريبية">
        <SectionHeading
          kicker="تنوع تدريبي متكامل"
          title="برامج الحصص الجماعية"
          actionLabel="الجدول الأسبوعي"
          onAction={() => onNavigate('schedule')}
        />

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
          {GYM_CLASSES.map((cls, idx) => (
            <motion.div
              key={cls.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
              className="snap-start shrink-0 w-[78vw] sm:w-[300px]"
            >
              <TiltCard
                maxTilt={9}
                onClick={() => {
                  triggerHaptic(10);
                  onNavigate('schedule');
                }}
                className="overflow-hidden cursor-pointer h-full"
              >
                <div className="relative h-48 w-full overflow-hidden rounded-t-3xl">
                  <SmartImage
                    imageId={cls.imageId}
                    alt={cls.title}
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 to-transparent" />
                  <div className="absolute bottom-3 right-4 left-4 flex items-center justify-between text-xs text-white/85">
                    <span className="font-bold text-[#C6FF00]">{cls.category}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Flame className="h-3.5 w-3.5 text-[#C6FF00]" />
                      {cls.calories} سعرة
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-black text-white">
                      {cls.title}
                    </h3>
                  </div>
                  <p className="text-xs text-white/65 leading-relaxed line-clamp-2">
                    {cls.description}
                  </p>
                  <div className="pt-1 flex items-center gap-2 text-[11px] text-white/60 tabular-nums">
                    <span>{cls.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>الشدة: {cls.intensity}</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Trainers Preview */}
      <section aria-label="فريق المدربين">
        <SectionHeading
          kicker="نخبة التدريب"
          title="مدربون يصنعون الفارق"
          actionLabel="كل المدربين"
          onAction={() => onNavigate('trainers')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
            >
              <TiltCard
                maxTilt={7}
                onClick={() => {
                  triggerHaptic(10);
                  onNavigate('trainers');
                }}
                className="p-4 cursor-pointer h-full"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#C6FF00]">
                      {trainer.specialty}
                    </p>
                    <h3 className="font-display text-base font-black text-white mt-0.5">
                      {trainer.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-black text-[#C6FF00] tabular-nums shrink-0">
                    <Star className="h-3.5 w-3.5 fill-[#C6FF00]" />
                    <span>{trainer.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-white/60 tabular-nums">
                  <span>خبرة {trainer.experienceYears} سنوات</span>
                  <span>{trainer.sessionsCount} جلسة</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Transformation Gallery */}
      <section aria-label="معرض التحولات">
        <SectionHeading
          kicker="نتائج حقيقية"
          title="معرض تحوّل الأبطال"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TRANSFORMATIONS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
            >
              <TiltCard maxTilt={7} className="overflow-hidden p-3.5 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <SmartImage
                      imageId={item.beforeImageId}
                      alt={`${item.memberName} قبل`}
                      className="h-full w-full"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2 right-2 text-[11px] font-bold text-white/85">
                      البداية
                    </span>
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#C6FF00]/40">
                    <SmartImage
                      imageId={item.afterImageId}
                      alt={`${item.memberName} بعد`}
                      className="h-full w-full"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2 right-2 text-[11px] font-black text-[#C6FF00]">
                      النتيجة
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2 pt-1">
                  <div>
                    <h3 className="font-display text-base font-black text-white">
                      {item.memberName}
                    </h3>
                    <p className="text-xs text-white/60 mt-0.5">{item.program}</p>
                  </div>
                  <div className="text-left shrink-0">
                    <span className="inline-flex items-center gap-1 font-display text-sm font-black text-[#C6FF00] tabular-nums">
                      <Trophy className="h-3.5 w-3.5" />
                      {item.resultSummary}
                    </span>
                    <p className="text-[11px] text-white/55 tabular-nums">{item.timeframe}</p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. Member Reviews */}
      <section aria-label="آراء المشتركين">
        <SectionHeading
          kicker="تجارب الأعضاء"
          title="ماذا يقولون عن قوة"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MEMBER_REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: idx * 0.07, duration: 0.4 }}
            >
              <TiltCard maxTilt={6} className="p-5 h-full flex flex-col justify-between gap-4">
                <p className="text-sm text-white/85 leading-relaxed">
                  «{rev.quote}»
                </p>

                <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                  <SmartImage
                    imageId={rev.imageId}
                    alt={rev.name}
                    className="h-11 w-11 rounded-full shrink-0 border border-[#C6FF00]/40"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-sm font-black text-white truncate">
                      {rev.name}
                    </h3>
                    <p className="text-xs text-white/60 truncate">{rev.role}</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#C6FF00] shrink-0">
                    <Star className="h-3.5 w-3.5 fill-[#C6FF00]" />
                    <span className="text-xs font-black tabular-nums">{rev.rating}.0</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. Hours & Facility Showcase */}
      <section aria-label="ساعات العمل والصالة">
        <SectionHeading
          kicker="مفتوح يومياً"
          title="أوقات الدوام والمرافق"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <TiltCard activeGlow maxTilt={5} className="lg:col-span-5 p-5 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-[#C6FF00]">
                <Clock className="h-5 w-5" />
                <h3 className="font-display text-lg font-black text-white">
                  ساعات العمل الرسمية
                </h3>
              </div>

              <div className="space-y-3">
                {GYM_HOURS.map((item) => (
                  <div
                    key={item.day}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/10 pb-3 last:border-none last:pb-0"
                  >
                    <span className="text-sm font-bold text-white">{item.day}</span>
                    <span className="text-xs sm:text-sm font-bold text-[#C6FF00] tabular-nums">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-white/65 pt-2 border-t border-white/10">
              <MapPin className="h-4 w-4 text-[#C6FF00] shrink-0" />
              <span>بغداد — المنصور، شارع 14 رمضان · موقف سيارات مجاني</span>
            </div>
          </TiltCard>

          <div className="lg:col-span-7 grid grid-cols-2 gap-3">
            <TiltCard maxTilt={6} className="overflow-hidden">
              <div className="relative h-48 sm:h-56 w-full">
                <SmartImage
                  imageId={FACILITY_IMAGE_IDS.mainFloor}
                  alt="صالة الحديد الرئيسية في نادي قوة"
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-xs">
                  <span className="font-black text-white">صالة الأوزان الحرة</span>
                  <Users className="h-3.5 w-3.5 text-[#C6FF00]" />
                </div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={6} className="overflow-hidden">
              <div className="relative h-48 sm:h-56 w-full">
                <SmartImage
                  imageId={FACILITY_IMAGE_IDS.recoveryZone}
                  alt="منطقة الاستشفاء واللياقة"
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-xs">
                  <span className="font-black text-white">منطقة الاستشفاء</span>
                  <Flame className="h-3.5 w-3.5 text-[#C6FF00]" />
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>
    </div>
  );
}
