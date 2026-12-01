import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Crown, RotateCw } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { MembershipPlan } from '../types';
import { GlossyButton } from './GlossyButton';
import { SmartImage } from './SmartImage';
import { triggerHaptic } from '../utils/haptics';

interface MembershipsScreenProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

function FlipPlanCard({
  plan,
  index,
  onSelectPlan,
}: {
  plan: MembershipPlan;
  index: number;
  onSelectPlan: (plan: MembershipPlan) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const prefersReduced = useReducedMotion();

  const toggleFlip = () => {
    triggerHaptic(10);
    setFlipped((prev) => !prev);
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-1000 w-full"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={
          prefersReduced
            ? { duration: 0.01 }
            : { type: 'spring', stiffness: 220, damping: 24 }
        }
        className="preserve-3d relative w-full min-h-[540px] sm:min-h-[560px]"
      >
        {/* FRONT FACE */}
        <div
          className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl overflow-hidden ${
            plan.popular
              ? 'glass-card-active ring-1 ring-[#C6FF00]/50'
              : 'glass-card'
          }`}
        >
          <div>
            {/* Plan Photo Header */}
            <div className="relative h-40 w-full overflow-hidden">
              <SmartImage
                imageId={plan.imageId}
                alt={plan.name}
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a07] via-black/45 to-transparent" />

              <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                {plan.popular ? (
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#C6FF00] px-3 py-1 text-xs font-black text-[#050505] lime-glow">
                    <Crown className="h-3.5 w-3.5" />
                    الأكثر طلبا
                  </span>
                ) : (
                  <span className="text-xs font-bold text-white/80">
                    {plan.durationLabel}
                  </span>
                )}

                <button
                  type="button"
                  onClick={toggleFlip}
                  aria-label={`اقلب بطاقة ${plan.name}`}
                  className="min-h-[38px] min-w-[38px] inline-flex items-center gap-1.5 rounded-xl bg-black/65 border border-white/15 px-3 py-1.5 text-xs font-bold text-white/90 hover:border-[#C6FF00]/50 transition-colors cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5 text-[#C6FF00]" />
                  <span>التفاصيل</span>
                </button>
              </div>

              <div className="absolute bottom-3 right-4 left-4">
                <h3 className="font-display text-xl font-black text-white">
                  {plan.name}
                </h3>
                <p className="text-xs text-white/70 mt-0.5">{plan.tagline}</p>
              </div>
            </div>

            {/* Price */}
            <div className="px-5 pt-4 pb-3 border-b border-white/10">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl sm:text-4xl font-black text-[#C6FF00] lime-text-glow tabular-nums">
                  {plan.priceIQD.toLocaleString('en-US')}
                </span>
                <span className="text-sm font-extrabold text-white/80">IQD</span>
              </div>
              <p className="text-xs text-white/55 mt-0.5 tabular-nums">
                يعادل {plan.monthlyEquivalentIQD.toLocaleString('en-US')} IQD شهرياً
              </p>
            </div>

            {/* Features */}
            <ul className="p-5 space-y-2.5">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85 leading-snug">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C6FF00]/15 text-[#C6FF00]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="p-5 pt-0">
            <GlossyButton
              onClick={() => onSelectPlan(plan)}
              className="w-full justify-center"
            >
              اشترك الآن
            </GlossyButton>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl p-6 ${
            plan.popular ? 'glass-card-active' : 'glass-card'
          }`}
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold text-[#C6FF00]">مزايا إضافية</p>
                <h3 className="font-display text-xl font-black text-white mt-0.5">
                  {plan.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={toggleFlip}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-bold text-white hover:border-[#C6FF00]/50 cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5 text-[#C6FF00]" />
                <span>الواجهة</span>
              </button>
            </div>

            <ul className="space-y-3.5">
              {plan.backPerks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-white/85 leading-relaxed">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C6FF00] text-[#050505]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-xs text-white/65 leading-relaxed">
              تفعيل البطاقة فوري داخل التطبيق التجريبي بعد إدخال الاسم ورقم الهاتف.
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-white/65">قيمة الاشتراك</span>
              <span className="font-display text-xl font-black text-[#C6FF00] tabular-nums">
                {plan.priceIQD.toLocaleString('en-US')} IQD
              </span>
            </div>
            <GlossyButton
              onClick={() => onSelectPlan(plan)}
              className="w-full justify-center"
            >
              اشترك في {plan.name}
            </GlossyButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function MembershipsScreen({ onSelectPlan }: MembershipsScreenProps) {
  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-[#C6FF00]">باقات الاشتراك المرنة</p>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-white">
          اختر خطتك وابدأ التحوّل
        </h1>
        <p className="text-sm text-white/65">
          اضغط على «التفاصيل» في أي بطاقة لقلبها واستعراض المزايا الإضافية.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {MEMBERSHIP_PLANS.map((plan, idx) => (
          <FlipPlanCard
            key={plan.id}
            plan={plan}
            index={idx}
            onSelectPlan={onSelectPlan}
          />
        ))}
      </div>
    </div>
  );
}
