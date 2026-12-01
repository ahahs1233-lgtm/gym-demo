import { Component, ErrorInfo, lazy, ReactNode, Suspense, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, Move3D, Sparkles } from 'lucide-react';
import { HERO_FALLBACK_IMAGE_ID } from '../data/gymData';
import { SmartImage } from './SmartImage';
import { GlossyButton } from './GlossyButton';
import { TiltCard } from './TiltCard';

const LazyHero3DCanvas = lazy(() => import('./Hero3DCanvas'));

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully switch to CSS 3D fallback card
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function HeroFallbackCard() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4 py-6">
      <TiltCard activeGlow maxTilt={11} className="w-full max-w-md overflow-hidden p-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
          <SmartImage
            imageId={HERO_FALLBACK_IMAGE_ID}
            alt="تدريب القوة في نادي قوة"
            priority
            className="h-full w-full"
            fallbackLabel="قوة — ابنِ جسمك. غيّر حياتك"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent" />
          <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-xs text-white/85">
            <span className="font-bold">صالة النخبة · بغداد</span>
            <span className="font-black text-[#C6FF00] tabular-nums">QOWA 3D</span>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

interface HeroSectionProps {
  onJoinClick: () => void;
  onBmiClick: () => void;
}

export function HeroSection({ onJoinClick, onBmiClick }: HeroSectionProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [webglReady, setWebglReady] = useState<boolean>(() => checkWebGLSupport());
  const [scrollVal, setScrollVal] = useState(0);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0.25]);
  const heroScale = useTransform(scrollY, [0, 420], [1, 0.94]);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      const clamped = Math.min(Math.max(latest / 500, 0), 1);
      setScrollVal(clamped);
    });
  }, [scrollY]);

  return (
    <section className="relative overflow-hidden pt-2 pb-6">
      {/* Ambient Electric Lime Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#C6FF00]/15 blur-[110px]"
      />

      <motion.div
        style={prefersReduced ? undefined : { opacity: heroOpacity, scale: heroScale }}
        className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6"
      >
        {/* 3D Interactive Stage */}
        <div className="relative lg:col-span-7 order-1 lg:order-2 h-[310px] sm:h-[380px] lg:h-[440px] w-full rounded-3xl border border-white/10 bg-[#080906]/90 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(198,255,0,0.12) 0%, rgba(5,5,5,0) 68%)',
            }}
          />

          {webglReady ? (
            <CanvasErrorBoundary fallback={<HeroFallbackCard />}>
              <Suspense fallback={<HeroFallbackCard />}>
                <LazyHero3DCanvas
                  scrollProgress={scrollVal}
                  reducedMotion={prefersReduced}
                  onContextLost={() => setWebglReady(false)}
                />
              </Suspense>
            </CanvasErrorBoundary>
          ) : (
            <HeroFallbackCard />
          )}

          {/* Subtle drag hint */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] text-white/75 border border-white/10">
            <Move3D className="h-3.5 w-3.5 text-[#C6FF00]" />
            <span>اسحب لتدوير الدمبل ثلاثي الأبعاد</span>
          </div>
        </div>

        {/* Copy & Primary CTA */}
        <div className="lg:col-span-5 order-2 lg:order-1 text-right space-y-4 px-1">
          <p className="text-xs sm:text-sm font-bold text-[#C6FF00] tracking-wide">
            نادي قوة الرياضي · تدريب القوة والأداء العالي
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.12] tracking-tight text-white [text-wrap:balance]">
            ابنِ جسمك.{' '}
            <span className="text-[#C6FF00] lime-text-glow block sm:inline">
              غيّر حياتك
            </span>
          </h1>

          <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
            بيئة تدريب مصممة للانضباط والنتائج الواقعية — أجهزة أولمبية، قياس أداء حي،
            ومدربون معتمدون يرفعون مستواك في كل حصة.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <GlossyButton onClick={onJoinClick}>
              <span>اشترك الآن</span>
              <ArrowLeft className="h-4 w-4" />
            </GlossyButton>

            <GlossyButton variant="glass" onClick={onBmiClick}>
              <Sparkles className="h-4 w-4 text-[#C6FF00]" />
              <span>احسب كتلة جسمك</span>
            </GlossyButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
