import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Ruler, Scale, Sparkles } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { MembershipPlan } from '../types';
import { TiltCard } from './TiltCard';
import { GlossyButton } from './GlossyButton';
import { triggerHaptic } from '../utils/haptics';

interface BmiScreenProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

export function BmiScreen({ onSelectPlan }: BmiScreenProps) {
  const prefersReduced = useReducedMotion();
  const [heightCm, setHeightCm] = useState(176);
  const [weightKg, setWeightKg] = useState(78);

  const bmiData = useMemo(() => {
    const hMeters = heightCm / 100;
    const raw = weightKg / (hMeters * hMeters);
    const value = Math.round(raw * 10) / 10;

    // Normalize 15..40 range to 0..1 for gauge
    const ratio = Math.min(Math.max((value - 15) / 25, 0), 1);

    let category = 'وزن مثالي';
    let recommendation =
      'توازن ممتاز! برنامج القوة والتضخيم 3 أشهر سيرفع الكتلة العضلية ويحافظ على تناسقك.';
    let suggestedPlanId: MembershipPlan['id'] = 'quarterly';

    if (value < 18.5) {
      category = 'نقص في الوزن';
      recommendation =
        'نوصي بخطة 3 أشهر مع التركيز على تمارين المقاومة الثقيلة وزيادة السعرات الصحية.';
      suggestedPlanId = 'quarterly';
    } else if (value >= 18.5 && value < 25) {
      category = 'وزن مثالي';
      recommendation =
        'أنت في النطاق المثالي! خطة 3 أشهر تمنحك التطور العضلي واللياقة المتوازنة.';
      suggestedPlanId = 'quarterly';
    } else if (value >= 25 && value < 30) {
      category = 'زيادة وزن بسيطة';
      recommendation =
        'نوصي بالخطة الشهرية أو الفصلية مع حصص HIIT وحرق الدهون 4 مرات أسبوعياً.';
      suggestedPlanId = 'monthly';
    } else {
      category = 'سمنة — وقت التغيير';
      recommendation =
        'الخطة السنوية مع متابعة المدرب الشخصي وحصص الاستشفاء هي الأنسب لتحوّل مستدام وآمن.';
      suggestedPlanId = 'yearly';
    }

    const plan =
      MEMBERSHIP_PLANS.find((p) => p.id === suggestedPlanId) ||
      MEMBERSHIP_PLANS[1];

    return { value, ratio, category, recommendation, plan };
  }, [heightCm, weightKg]);

  // Semicircle SVG arc geometry (radius = 100, center = (130, 125))
  const arcRadius = 96;
  const arcLength = Math.PI * arcRadius;
  const strokeDashoffset = arcLength * (1 - bmiData.ratio);
  // Needle angle from -90deg (left) to +90deg (right)
  const needleAngleDeg = -90 + bmiData.ratio * 180;

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-[#C6FF00]">تشخيص سريع</p>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-white">
          حاسبة كتلة الجسم BMI
        </h1>
        <p className="text-sm text-white/65">
          اضبط الطول والوزن لحساب مؤشر كتلة جسمك واكتشاف الخطة الأنسب لك.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Animated Glowing Gauge */}
        <TiltCard activeGlow maxTilt={6} className="lg:col-span-7 p-6 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[320px]">
            <svg viewBox="0 0 260 155" className="w-full overflow-visible" aria-hidden="true">
              <defs>
                <filter id="bmi-lime-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow
                    dx="0"
                    dy="0"
                    stdDeviation="5"
                    floodColor="#C6FF00"
                    floodOpacity="0.9"
                  />
                </filter>
              </defs>

              {/* Background Track */}
              <path
                d="M 34 125 A 96 96 0 0 1 226 125"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="16"
                strokeLinecap="round"
              />

              {/* Animated Lime Progress Arc */}
              <motion.path
                d="M 34 125 A 96 96 0 0 1 226 125"
                fill="none"
                stroke="#C6FF00"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={arcLength}
                animate={{ strokeDashoffset }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 130, damping: 20 }
                }
                filter="url(#bmi-lime-glow)"
              />

              {/* Animated Needle */}
              <motion.g
                style={{ originX: '130px', originY: '125px' }}
                animate={{ rotate: needleAngleDeg }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 160, damping: 18 }
                }
              >
                <line
                  x1="130"
                  y1="125"
                  x2="130"
                  y2="46"
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="130" cy="125" r="8" fill="#C6FF00" />
                <circle cx="130" cy="125" r="3.5" fill="#050505" />
              </motion.g>

              {/* Min/Max labels */}
              <text x="26" y="148" fill="rgba(255,255,255,0.5)" fontSize="11" fontWeight="700">
                15
              </text>
              <text x="218" y="148" fill="rgba(255,255,255,0.5)" fontSize="11" fontWeight="700">
                40
              </text>
            </svg>

            <div className="text-center -mt-3 space-y-1">
              <div className="font-display text-5xl sm:text-6xl font-black text-[#C6FF00] lime-text-glow tabular-nums">
                {bmiData.value.toFixed(1)}
              </div>
              <p className="font-display text-lg font-black text-white">
                {bmiData.category}
              </p>
            </div>
          </div>

          {/* Sliders */}
          <div className="w-full space-y-5 mt-6 pt-5 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 font-bold text-white/85">
                  <Ruler className="h-4 w-4 text-[#C6FF00]" />
                  الطول (سم)
                </span>
                <span className="font-display text-lg font-black text-[#C6FF00] tabular-nums">
                  {heightCm} سم
                </span>
              </div>
              <input
                type="range"
                min={140}
                max={215}
                value={heightCm}
                aria-label="الطول بالسنتيمتر"
                onChange={(e) => {
                  triggerHaptic(5);
                  setHeightCm(Number(e.target.value));
                }}
                className="w-full h-2.5 rounded-full appearance-none bg-white/15 accent-[#C6FF00] cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 font-bold text-white/85">
                  <Scale className="h-4 w-4 text-[#C6FF00]" />
                  الوزن (كغم)
                </span>
                <span className="font-display text-lg font-black text-[#C6FF00] tabular-nums">
                  {weightKg} كغم
                </span>
              </div>
              <input
                type="range"
                min={40}
                max={160}
                value={weightKg}
                aria-label="الوزن بالكيلوغرام"
                onChange={(e) => {
                  triggerHaptic(5);
                  setWeightKg(Number(e.target.value));
                }}
                className="w-full h-2.5 rounded-full appearance-none bg-white/15 accent-[#C6FF00] cursor-pointer"
              />
            </div>
          </div>
        </TiltCard>

        {/* Suggested Plan Card */}
        <TiltCard maxTilt={6} className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-black text-[#C6FF00]">
              <Sparkles className="h-4 w-4" />
              <span>التوصية التدريبية لك</span>
            </div>

            <h2 className="font-display text-2xl font-black text-white">
              {bmiData.plan.name}
            </h2>

            <p className="text-sm text-white/75 leading-relaxed">
              {bmiData.recommendation}
            </p>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-white/60">السعر المقترح</span>
                <span className="font-display text-2xl font-black text-[#C6FF00] tabular-nums">
                  {bmiData.plan.priceIQD.toLocaleString('en-US')} IQD
                </span>
              </div>
              <p className="text-xs text-white/60">
                المدة: {bmiData.plan.durationLabel} · شامل التقييم الأولي
              </p>
            </div>
          </div>

          <GlossyButton
            onClick={() => onSelectPlan(bmiData.plan)}
            className="w-full justify-center"
          >
            <span>اشترك في {bmiData.plan.name}</span>
            <ArrowLeft className="h-4 w-4" />
          </GlossyButton>
        </TiltCard>
      </div>
    </div>
  );
}
