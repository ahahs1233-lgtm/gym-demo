import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, CreditCard, Phone, ShieldCheck, User, X } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { JoinedMember, MembershipPlan } from '../types';
import { GlossyButton } from './GlossyButton';
import { TiltCard } from './TiltCard';
import { triggerHaptic } from '../utils/haptics';

interface JoinModalProps {
  isOpen: boolean;
  initialPlan: MembershipPlan | null;
  existingCard: JoinedMember | null;
  onClose: () => void;
  onCompleteJoin: (member: JoinedMember) => void;
}

export function JoinModal({
  isOpen,
  initialPlan,
  existingCard,
  onClose,
  onCompleteJoin,
}: JoinModalProps) {
  const prefersReduced = useReducedMotion();
  const [selectedPlanId, setSelectedPlanId] = useState<MembershipPlan['id']>(
    initialPlan?.id || 'quarterly',
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [createdMember, setCreatedMember] = useState<JoinedMember | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    if (initialPlan) {
      setSelectedPlanId(initialPlan.id);
      setCreatedMember(null);
    } else if (existingCard) {
      setCreatedMember(existingCard);
    } else {
      setSelectedPlanId('quarterly');
      setCreatedMember(null);
    }
  }, [isOpen, initialPlan, existingCard]);

  // Active plan metadata
  const activePlan =
    MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId) || MEMBERSHIP_PLANS[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 3) {
      setErrorMsg('يرجى إدخال الاسم الكامل (3 أحرف على الأقل).');
      return;
    }
    if (cleanPhone.length < 8) {
      setErrorMsg('يرجى إدخال رقم هاتف صحيح.');
      return;
    }

    setErrorMsg('');
    triggerHaptic(15);

    const chosenPlan =
      MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId) || activePlan;

    const randomDigits = Math.floor(100000 + Math.random() * 899999);
    const member: JoinedMember = {
      id: `mem-${Date.now()}`,
      memberNumber: `QW-${randomDigits}`,
      name: cleanName,
      phone: cleanPhone,
      planId: chosenPlan.id,
      planName: chosenPlan.name,
      priceIQD: chosenPlan.priceIQD,
      monthlyEquivalentIQD: chosenPlan.monthlyEquivalentIQD,
      joinedAt: new Date().toISOString(),
    };

    onCompleteJoin(member);
    setCreatedMember(member);
  };

  const resetToForm = () => {
    setCreatedMember(null);
    setName('');
    setPhone('');
    setErrorMsg('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md p-0 sm:p-4"
        >
          <motion.div
            initial={prefersReduced ? false : { y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#0b0c09] border border-white/15 p-5 sm:p-6 space-y-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div>
                <p className="text-xs font-bold text-[#C6FF00]">
                  {createdMember ? 'تم تفعيل العضوية التجريبية' : 'انضمام فوري'}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-black text-white">
                  {createdMember ? 'بطاقة عضوية قوة' : 'تأكيد الاشتراك'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-2xl bg-white/[0.06] border border-white/10 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {createdMember ? (
              /* Stunning 3D-tilting Membership Card */
              <div className="space-y-5">
                <TiltCard
                  activeGlow
                  maxTilt={12}
                  className="overflow-hidden p-6 bg-gradient-to-br from-[#161a0e] via-[#090909] to-[#050505] border border-[#C6FF00]/55"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-display text-2xl font-black text-[#C6FF00] lime-text-glow tracking-tight">
                        قوة
                      </span>
                      <p className="text-[11px] font-bold text-white/60 mt-0.5">
                        بطاقة عضو النخبة · نموذج تجريبي
                      </p>
                    </div>
                    <CreditCard className="h-6 w-6 text-[#C6FF00]" />
                  </div>

                  <div className="mt-7 space-y-1">
                    <p className="text-[11px] text-white/55">اسم العضو</p>
                    <p className="font-display text-2xl font-black text-white">
                      {createdMember.name}
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
                    <div>
                      <p className="text-white/55">رقم العضوية</p>
                      <p className="font-display text-base font-black text-[#C6FF00] tabular-nums mt-0.5">
                        {createdMember.memberNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/55">الخطة المختارة</p>
                      <p className="font-bold text-white mt-0.5">
                        {createdMember.planName}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/55">الهاتف</p>
                      <p className="font-bold text-white/85 tabular-nums mt-0.5" dir="ltr">
                        {createdMember.phone}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/55">قيمة الباقة</p>
                      <p className="font-bold text-[#C6FF00] tabular-nums mt-0.5">
                        {createdMember.priceIQD.toLocaleString('en-US')} IQD
                      </p>
                    </div>
                  </div>
                </TiltCard>

                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 text-xs text-white/70 leading-relaxed flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#C6FF00] shrink-0 mt-0.5" />
                  <span>
                    تم حفظ البطاقة محلياً على جهازك للمعاينة فقط. هذا نموذج عرض تجريبي ولا يرسل أي بيانات أو يجري عمليات دفع حقيقية.
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <GlossyButton onClick={onClose} className="w-full justify-center">
                    تم · العودة للتطبيق
                  </GlossyButton>
                  <GlossyButton
                    variant="glass"
                    onClick={resetToForm}
                    className="w-full sm:w-auto justify-center"
                  >
                    تسجيل عضو آخر
                  </GlossyButton>
                </div>
              </div>
            ) : (
              /* Join Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Plan selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-white/80">
                    اختر الباقة
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {MEMBERSHIP_PLANS.map((plan) => {
                      const active = plan.id === selectedPlanId;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => {
                            triggerHaptic(10);
                            setSelectedPlanId(plan.id);
                          }}
                          className={`min-h-[68px] rounded-2xl p-2.5 text-center border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C6FF00]/15 border-[#C6FF00] text-white lime-glow'
                              : 'bg-white/[0.04] border-white/10 text-white/70 hover:border-white/25'
                          }`}
                        >
                          <p className="text-xs font-black truncate">{plan.durationLabel}</p>
                          <p className="mt-1 font-display text-sm font-black text-[#C6FF00] tabular-nums">
                            {(plan.priceIQD / 1000).toLocaleString('en-US')}k
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="join-name" className="block text-xs font-bold text-white/80">
                    الاسم الكامل
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C6FF00]" />
                    <input
                      id="join-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثال: سيف علي المنصوري"
                      className="w-full min-h-[48px] rounded-2xl bg-white/[0.06] border border-white/15 pr-10 pl-4 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C6FF00]"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="join-phone" className="block text-xs font-bold text-white/80">
                    رقم الهاتف
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C6FF00]" />
                    <input
                      id="join-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0770 123 4567"
                      className="w-full min-h-[48px] rounded-2xl bg-white/[0.06] border border-white/15 pr-10 pl-4 text-right text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C6FF00] tabular-nums"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-bold text-amber-400">{errorMsg}</p>
                )}

                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 flex items-center justify-between text-xs">
                  <span className="text-white/70">إجمالي الباقة المختارة (معاينة تجريبية)</span>
                  <span className="font-display text-lg font-black text-[#C6FF00] tabular-nums">
                    {(
                      MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId)?.priceIQD ||
                      activePlan.priceIQD
                    ).toLocaleString('en-US')}{' '}
                    IQD
                  </span>
                </div>

                <GlossyButton type="submit" className="w-full justify-center">
                  <Check className="h-4 w-4" />
                  <span>تأكيد وإصدار بطاقة العضوية</span>
                </GlossyButton>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
