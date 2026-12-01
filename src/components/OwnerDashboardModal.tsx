import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DollarSign, Lock, RotateCcw, Users, X } from 'lucide-react';
import { JoinedMember } from '../types';
import { GlossyButton } from './GlossyButton';
import { TiltCard } from './TiltCard';
import { triggerHaptic } from '../utils/haptics';

interface OwnerDashboardModalProps {
  isOpen: boolean;
  members: JoinedMember[];
  onClose: () => void;
  onResetDemo: () => void;
}

const OWNER_PIN = '1234';

export function OwnerDashboardModal({
  isOpen,
  members,
  onClose,
  onResetDemo,
}: OwnerDashboardModalProps) {
  const prefersReduced = useReducedMotion();
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);

  const stats = useMemo(() => {
    const count = members.length;
    const expectedMonthlyIncome = members.reduce(
      (sum, m) => sum + m.monthlyEquivalentIQD,
      0,
    );
    const totalCollectedDemo = members.reduce((sum, m) => sum + m.priceIQD, 0);
    return { count, expectedMonthlyIncome, totalCollectedDemo };
  }, [members]);

  const handleDigit = (digit: string) => {
    triggerHaptic(8);
    setPinError(false);
    const next = (pin + digit).slice(0, 4);
    setPin(next);
    if (next.length === 4) {
      if (next === OWNER_PIN) {
        triggerHaptic(16);
        setUnlocked(true);
      } else {
        setPinError(true);
        setTimeout(() => setPin(''), 360);
      }
    }
  };

  const handleClose = () => {
    setPin('');
    setPinError(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-4"
        >
          <motion.div
            initial={prefersReduced ? false : { y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? undefined : { y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="w-full sm:max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#0b0c09] border border-white/15 p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C6FF00]/15 text-[#C6FF00]">
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#C6FF00]">إدارة النادي</p>
                  <h2 className="font-display text-xl font-black text-white">
                    لوحة المالك
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="إغلاق لوحة المالك"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-2xl bg-white/[0.06] border border-white/10 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!unlocked ? (
              /* PIN Pad */
              <div className="py-4 max-w-xs mx-auto text-center space-y-5">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">
                    أدخل رمز الدخول (PIN)
                  </p>
                  <p className="text-xs text-white/55 tabular-nums">
                    الرمز التجريبي: 1234
                  </p>
                </div>

                {/* 4 PIN Indicators */}
                <div className="flex items-center justify-center gap-3" dir="ltr">
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      className={`h-4 w-4 rounded-full border transition-all ${
                        pin.length > idx
                          ? 'bg-[#C6FF00] border-[#C6FF00] lime-glow scale-110'
                          : pinError
                            ? 'border-red-400 bg-red-400/20'
                            : 'border-white/25 bg-white/5'
                      }`}
                    />
                  ))}
                </div>

                {pinError && (
                  <p className="text-xs font-bold text-red-400">
                    رمز غير صحيح — جرّب 1234
                  </p>
                )}

                <div className="grid grid-cols-3 gap-2.5" dir="ltr">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleDigit(d)}
                      className="min-h-[54px] rounded-2xl bg-white/[0.06] border border-white/10 font-display text-xl font-black text-white hover:border-[#C6FF00]/50 active:scale-95 transition-all cursor-pointer tabular-nums"
                    >
                      {d}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setPin('')}
                    className="min-h-[54px] rounded-2xl bg-white/[0.04] border border-white/10 text-xs font-bold text-white/65 hover:text-white cursor-pointer"
                  >
                    مسح
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDigit('0')}
                    className="min-h-[54px] rounded-2xl bg-white/[0.06] border border-white/10 font-display text-xl font-black text-white hover:border-[#C6FF00]/50 active:scale-95 transition-all cursor-pointer tabular-nums"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={() => setPin((p) => p.slice(0, -1))}
                    className="min-h-[54px] rounded-2xl bg-white/[0.04] border border-white/10 text-xs font-bold text-white/65 hover:text-white cursor-pointer"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ) : (
              /* Unlocked Owner Analytics */
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <TiltCard activeGlow maxTilt={5} className="p-4">
                    <div className="flex items-center justify-between text-xs text-white/65">
                      <span>إجمالي المشتركين المسجلين</span>
                      <Users className="h-4 w-4 text-[#C6FF00]" />
                    </div>
                    <div className="mt-2 font-display text-3xl font-black text-white tabular-nums">
                      {stats.count.toLocaleString('en-US')}
                    </div>
                  </TiltCard>

                  <TiltCard activeGlow maxTilt={5} className="p-4">
                    <div className="flex items-center justify-between text-xs text-white/65">
                      <span>الدخل الشهري المتوقع</span>
                      <DollarSign className="h-4 w-4 text-[#C6FF00]" />
                    </div>
                    <div className="mt-2 font-display text-2xl sm:text-3xl font-black text-[#C6FF00] lime-text-glow tabular-nums">
                      {stats.expectedMonthlyIncome.toLocaleString('en-US')}{' '}
                      <span className="text-sm text-white/80">IQD</span>
                    </div>
                  </TiltCard>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-black text-white">
                      الأعضاء الجدد (بيانات محلية تجريبية)
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        onResetDemo();
                      }}
                      className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-bold text-white/65 hover:text-[#C6FF00] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>إعادة ضبط البيانات</span>
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {members.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-2xl bg-white/[0.05] border border-white/10 p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-display text-sm font-black text-white truncate">
                            {m.name}
                          </p>
                          <p className="text-xs text-white/60 tabular-nums mt-0.5">
                            {m.memberNumber} · {m.planName}
                          </p>
                        </div>
                        <div className="text-left shrink-0">
                          <p className="font-display text-sm font-black text-[#C6FF00] tabular-nums">
                            {m.priceIQD.toLocaleString('en-US')} IQD
                          </p>
                          <p className="text-[11px] text-white/50 tabular-nums" dir="ltr">
                            {m.phone}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <GlossyButton
                  variant="glass"
                  onClick={() => {
                    setUnlocked(false);
                    setPin('');
                    handleClose();
                  }}
                  className="w-full justify-center"
                >
                  قفل اللوحة وإغلاق
                </GlossyButton>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
