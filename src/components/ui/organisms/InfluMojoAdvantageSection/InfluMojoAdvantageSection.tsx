'use client';

import React, { useRef, useState, useCallback, useMemo } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from 'framer-motion';
import { Users, ShoppingCart, ShieldCheck, Rocket } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import {
  AdvantageStep,
  InfluMojoAdvantageSectionProps,
} from './InfluMojoAdvantageSection.types';

const DEFAULT_STEPS: AdvantageStep[] = [
  {
    id: 'instant-collaborations',
    title: 'Instant Collaborations',
    description:
      'Discover → Add to Cart → Pay → Done.\nLaunch verified influencer campaigns in minutes.',
    icon: Users,
    media: {
      type: 'placeholder',
      accentColor: '#B8B8B8',
      alt: 'Preview of instant collaboration flow',
    },
  },
  {
    id: 'verified-creators',
    title: 'Verified Creator Marketplace',
    description:
      'Access a curated catalog of vetted influencers.\nSee transparent pricing and performance insights instantly.',
    icon: ShieldCheck,
    media: {
      type: 'image',
      src: '/assets/media/images/Dashboard.png',
      alt: 'Verified creator dashboard preview',
    },
  },
  {
    id: 'smart-checkout',
    title: 'Smart Checkout & Contracts',
    description:
      'Bundle deliverables into a single cart.\nSecure payments, automated contracts, and GST-compliant invoices.',
    icon: ShoppingCart,
    media: {
      type: 'video',
      src: '/assets/media/videos/work-1.mp4',
      poster: '/assets/media/images/work-1.jpg',
      alt: 'Smart checkout video walkthrough',
    },
  },
  {
    id: 'campaign-launch',
    title: 'Campaign Launch in Seconds',
    description:
      'Approve draft content, track milestones, and go live effortlessly.\nMeasure ROI with real-time reporting dashboards.',
    icon: Rocket,
    media: {
      type: 'placeholder',
      accentColor: '#B8B8B8',
      alt: 'Campaign performance analytics preview',
    },
  },
];

const ICON_SIZE = 60;
const ICON_CENTER_TO_CENTER = 200;
const VERTICAL_LINE_LEFT = 249;

export const InfluMojoAdvantageSection = ({
  className,
  steps: stepsProp,
  primaryCtaLabel,
  secondaryCtaLabel,
  onPrimaryCta,
  onSecondaryCta,
}: InfluMojoAdvantageSectionProps) => {
  const steps = useMemo(() => {
    const src = stepsProp && stepsProp.length > 0 ? stepsProp : DEFAULT_STEPS;
    return src.slice(0, 4);
  }, [stepsProp]);

  const stepCount = steps.length;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (stepCount === 0) return;
    
    // For 4 steps over 600vh (3 transitions × 200vh each):
    // Icon 1 at intersection: 0vh (0%)
    // Icon 2 at intersection: 200vh (33.3%)
    // Icon 3 at intersection: 400vh (66.6%)
    // Icon 4 at intersection: 600vh (100%)
    let stepIndex = 0;
    
    if (latest >= 0.875) {
      stepIndex = 3;
    } else if (latest >= 0.583) {
      stepIndex = 2;
    } else if (latest >= 0.292) {
      stepIndex = 1;
    } else {
      stepIndex = 0;
    }
    
    if (stepIndex !== activeStep) {
      setActiveStep(stepIndex);
    }
  });

  const handleIconClick = useCallback(
    (index: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const stepHeight = rect.height / stepCount;
      const targetScroll = rect.top + window.scrollY + index * stepHeight;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    },
    [stepCount]
  );

  if (stepCount === 0) return null;

  const primaryLabel = primaryCtaLabel ?? 'Register as a Brand';
  const secondaryLabel = secondaryCtaLabel ?? 'How it works?';
  
  // Timeline moves left smoothly: 600px total (3 * 200px) over 400vh
  const timelineX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -(stepCount - 1) * ICON_CENTER_TO_CENTER]
  );
  
  // Cards slide up smoothly
  // Container is 400% tall with 4 cards of 25% each (= 100% of viewport each)
  // To show all 4 cards, we move from 0% to -300%
  // This gives us: 0vh=Card1, 100vh=Card2, 200vh=Card3, 300vh=Card4
  const cardsY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', `-${(stepCount - 1) * 100}%`]
  );

  return (
    <section
      ref={containerRef}
      className={cn('relative w-full bg-[#F8F4E8]', className)}
      style={{
        // Give LOTS of scroll space for very slow, gradual transitions
        // 3 transitions × 200vh each = 600vh total
        height: `${(stepCount - 1) * 200}vh`,
      }}
    >
      <div
        className="sticky top-0 left-0 right-0 z-10 w-full px-4 md:px-[74px]"
        style={{ height: '100vh' }}
      >
        <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-center py-12">
          {/* Header */}
          <div className="mb-4 flex flex-col gap-2">
            <button
              type="button"
              className="self-start rounded-full bg-secondary px-5 py-2 font-poppins text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              I am a Brand
            </button>
            <h2
              className="font-alice text-tertiary"
              style={{
                fontSize: 'clamp(32px, 3.06vw, 44px)',
                lineHeight: '110%',
              }}
            >
              The InfluMojo Advantage
            </h2>
          </div>

          {/* Centered subheading */}
          <div className="mb-8 text-center">
            <h3
              className="font-alice text-tertiary"
              style={{
                fontSize: 'clamp(24px, 2.08vw, 30px)',
                lineHeight: '110%',
              }}
            >
              Collaborate in Seconds.
            </h3>
          </div>

          {/* Vertical line */}
          <div 
            className="absolute w-px bg-tertiary/20 z-0"
            style={{
              left: `clamp(16px, ${(VERTICAL_LINE_LEFT / 1440) * 100}vw, ${VERTICAL_LINE_LEFT}px)`,
              top: '200px',
              bottom: '200px',
            }}
          />

          {/* Cards Container - ONE CARD AT A TIME VISIBLE */}
          <div className="relative mb-10 overflow-hidden" style={{ height: 'clamp(300px, 42vh, 350px)' }}>
            <motion.div
              className="flex flex-col"
              style={{
                height: `${stepCount * 100}%`,
                y: cardsY,
              }}
            >
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className="flex shrink-0 w-full"
                  style={{ height: `${100 / stepCount}%` }}
                >
                  {/* ONE CARD = Text (left) + Video (right) */}
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 w-full items-center">
                    {/* Left: Text */}
                    <div className="flex flex-col justify-center gap-3 pl-8 md:pl-12 lg:pl-16">
                      <h4
                        className="font-poppins font-semibold text-secondary"
                        style={{
                          fontSize: 'clamp(24px, 2.2vw, 32px)',
                          lineHeight: '120%',
                        }}
                      >
                        {step.title}
                      </h4>
                      <div
                        className="space-y-2 font-poppins text-tertiary"
                        style={{
                          fontSize: 'clamp(15px, 1.3vw, 18px)',
                          lineHeight: '150%',
                        }}
                      >
                        {step.description.split('\n').map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </div>

                    {/* Right: Video */}
                    <div className="flex items-center justify-center lg:justify-start">
                      <div
                        className="relative overflow-hidden rounded-2xl border border-white/70 shadow-md"
                        style={{
                          width: 'clamp(280px, 24vw, 340px)',
                          height: 'clamp(220px, 30vh, 240px)',
                          backgroundColor: step.media?.accentColor ?? '#B8B8B8',
                        }}
                      >
                        {step.media?.type === 'image' && step.media.src && (
                          <Image
                            src={step.media.src}
                            alt={step.media.alt ?? step.title}
                            fill
                            className="object-cover"
                            priority={index === 0}
                          />
                        )}

                        {step.media?.type === 'video' && step.media.src && (
                          <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            poster={step.media.poster}
                            className="absolute inset-0 h-full w-full object-cover"
                          >
                            <source src={step.media.src} />
                          </video>
                        )}

                        {(!step.media || step.media.type === 'placeholder') && (
                          <div className="flex h-full flex-col items-center justify-center gap-2 text-tertiary/50">
                            <step.icon className="h-12 w-12" />
                            <span className="font-poppins text-xs uppercase tracking-wider">
                              Coming Soon
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Timeline */}
          <div className="relative mb-8 overflow-hidden" style={{ height: '90px' }}>
            <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-tertiary/20" />

            <motion.div
              className="relative flex items-center py-4"
              style={{
                x: timelineX,
                gap: `${ICON_CENTER_TO_CENTER}px`,
                paddingLeft: `calc(clamp(16px, ${(VERTICAL_LINE_LEFT / 1440) * 100}vw, ${VERTICAL_LINE_LEFT}px) - ${ICON_SIZE / 2}px)`,
              }}
            >
              {steps.map((step, index) => {
                const Icon = step.icon ?? Users;
                const isActive = index === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleIconClick(index)}
                    className="relative flex shrink-0 items-center justify-center rounded-full transition-all duration-300"
                    style={{
                      width: `${ICON_SIZE}px`,
                      height: `${ICON_SIZE}px`,
                      backgroundColor: '#F37135',
                      opacity: isActive ? 1 : 0.7,
                      transform: isActive ? 'scale(1.15)' : 'scale(1)',
                      boxShadow: isActive ? '0 4px 12px rgba(243, 113, 53, 0.4)' : 'none',
                    }}
                  >
                    <Icon className="h-7 w-7 text-white" strokeWidth={2.5} />
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="rounded-full bg-secondary px-12 py-3 font-poppins text-base font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              {primaryLabel}
            </button>
            <button
              type="button"
              onClick={onSecondaryCta}
              className="rounded-full border-2 border-tertiary bg-transparent px-12 py-3 font-poppins text-base font-semibold text-tertiary transition hover:bg-tertiary/5"
            >
              {secondaryLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
