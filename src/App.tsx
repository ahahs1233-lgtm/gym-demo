import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { CreditCard, Lock } from 'lucide-react';
import { MEMBERSHIP_PLANS } from './data/gymData';
import { JoinedMember, MembershipPlan, TabId } from './types';
import {
  loadActiveMember,
  loadMembers,
  resetDemoMembers,
  saveNewMember,
} from './utils/storage';
import { triggerHaptic } from './utils/haptics';
import { HomeScreen } from './components/HomeScreen';
import { MembershipsScreen } from './components/MembershipsScreen';
import { TrainersScreen } from './components/TrainersScreen';
import { ScheduleScreen } from './components/ScheduleScreen';
import { BmiScreen } from './components/BmiScreen';
import { BottomNav } from './components/BottomNav';
import { JoinModal } from './components/JoinModal';
import { OwnerDashboardModal } from './components/OwnerDashboardModal';

const TOP_NAV_LINKS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'memberships', label: 'العضويات' },
  { id: 'trainers', label: 'المدربون' },
  { id: 'schedule', label: 'الجدول' },
  { id: 'bmi', label: 'BMI' },
];

export default function App() {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [joinOpen, setJoinOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [members, setMembers] = useState<JoinedMember[]>(() => loadMembers());
  const [activeCard, setActiveCard] = useState<JoinedMember | null>(() =>
    loadActiveMember(),
  );

  const openJoinWithPlan = (plan: MembershipPlan | null) => {
    triggerHaptic(10);
    setSelectedPlan(plan);
    setJoinOpen(true);
  };

  const openMyCardOrJoin = () => {
    triggerHaptic(10);
    if (activeCard) {
      setSelectedPlan(null);
      setJoinOpen(true);
    } else {
      setSelectedPlan(MEMBERSHIP_PLANS[1]);
      setJoinOpen(true);
    }
  };

  const handleCompleteJoin = (member: JoinedMember) => {
    const updated = saveNewMember(member);
    setMembers(updated);
    setActiveCard(member);
  };

  const handleResetDemo = () => {
    const reset = resetDemoMembers();
    setMembers(reset);
    setActiveCard(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#050505] text-white flex flex-col">
        {/* Clean 3-Zone Top Header */}
        <header className="relative z-30 border-b border-white/10 bg-[#050505]/90">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 h-16">
            {/* Zone 1: Brand Wordmark */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                setActiveTab('home');
              }}
              className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#C6FF00] lime-text-glow whitespace-nowrap shrink-0 cursor-pointer"
            >
              قوة
            </button>

            {/* Zone 2: Desktop Single-Line Nav Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-white/70">
              {TOP_NAV_LINKS.map((item) => {
                const active = item.id === activeTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      setActiveTab(item.id);
                    }}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active ? 'text-[#C6FF00]' : 'hover:text-white'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="desktop-nav-underline"
                        className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#C6FF00]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <button
              type="button"
              onClick={openMyCardOrJoin}
              className="min-h-[42px] inline-flex items-center gap-2 rounded-2xl bg-[#C6FF00] px-4 py-2 text-xs sm:text-sm font-black text-[#050505] lime-glow hover:brightness-105 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeCard ? (
                <>
                  <CreditCard className="h-4 w-4" />
                  <span>بطاقتي</span>
                </>
              ) : (
                <span>انضم الآن</span>
              )}
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-5 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
              {activeTab === 'home' && (
                <HomeScreen
                  onNavigate={setActiveTab}
                  onStartJoin={() => openJoinWithPlan(MEMBERSHIP_PLANS[1])}
                />
              )}
              {activeTab === 'memberships' && (
                <MembershipsScreen
                  onSelectPlan={(plan) => openJoinWithPlan(plan)}
                />
              )}
              {activeTab === 'trainers' && <TrainersScreen />}
              {activeTab === 'schedule' && <ScheduleScreen />}
              {activeTab === 'bmi' && (
                <BmiScreen onSelectPlan={(plan) => openJoinWithPlan(plan)} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Footer with Demo Attribution & Small Owner Lock Icon */}
        <footer className="border-t border-white/10 pb-24 pt-5 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl flex items-center justify-between gap-4 text-xs text-white/55">
            <p className="font-bold">نموذج تجريبي من أحمد ديجتل</p>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                setOwnerOpen(true);
              }}
              aria-label="دخول لوحة المالك"
              title="لوحة المالك"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-white/40 hover:text-[#C6FF00] hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <Lock className="h-4 w-4" />
            </button>
          </div>
        </footer>

        {/* Floating Glass Bottom Navigation */}
        <BottomNav activeTab={activeTab} onChange={setActiveTab} />

        {/* Join & 3D Membership Card Modal */}
        <JoinModal
          isOpen={joinOpen}
          initialPlan={selectedPlan}
          existingCard={activeCard}
          onClose={() => setJoinOpen(false)}
          onCompleteJoin={handleCompleteJoin}
        />

        {/* Owner Dashboard Modal (PIN 1234) */}
        <OwnerDashboardModal
          isOpen={ownerOpen}
          members={members}
          onClose={() => setOwnerOpen(false)}
          onResetDemo={handleResetDemo}
        />
      </div>
    </MotionConfig>
  );
}
