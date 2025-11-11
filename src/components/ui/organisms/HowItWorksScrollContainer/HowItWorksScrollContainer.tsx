'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { HowItWorksScrollContainerProps } from './HowItWorksScrollContainer.types';
import { HowItWorksSection } from '../HowItWorksSection';
import { HowItWorksStep2Section } from '../HowItWorksStep2Section';
import { HowItWorksStep3Section } from '../HowItWorksStep3Section';

export const HowItWorksScrollContainer = ({ className, nextSection }: HowItWorksScrollContainerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Step 1: visible from 0-20% (stays sticky longer), no fade
  const step1Opacity = useTransform(scrollYProgress, [0, 0.30], [1, 1]);
  
  // Step 2: starts sliding in at 18%, fully visible by 30%, stays 30-45%, no fade
  const step2Opacity = useTransform(scrollYProgress, [0, 0.18], [0, 1]);
  const step2Y = useTransform(scrollYProgress, [0.18, 0.30], ['100%', '0%']);
  
  // Step 3: starts sliding in at 48%, fully visible by 60%, stays 60-75%, no fade
  const step3Opacity = useTransform(scrollYProgress, [0, 0.48], [0, 1]);
  const step3Y = useTransform(scrollYProgress, [0.48, 0.60], ['100%', '0%']);
  
  // AppDownload: starts sliding in at 80%, fully visible by 92%, stays until end, no fade
  const nextSectionOpacity = useTransform(scrollYProgress, [0, 0.80], [0, 1]);
  const nextSectionY = useTransform(scrollYProgress, [0.80, 0.92], ['100%', '0%']);

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      {/* Wrapper that reserves scroll space - longer for better sticky duration */}
      <div style={{ height: nextSection ? '250vh' : '220vh' }}>
        {/* Sticky container that holds all steps in the same position */}
        <div style={{ 
          position: 'sticky', 
          top: 0, 
          height: '100vh',
          width: '100%',
          overflow: 'hidden'
        }}>
          {/* Step 1 */}
          <motion.div 
            style={{ 
              position: 'absolute',
              inset: 0,
              zIndex: 1,
              opacity: step1Opacity,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <HowItWorksSection isSticky={true} />
          </motion.div>
          
          {/* Step 2 - slides up from below */}
          <motion.div 
            style={{ 
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              opacity: step2Opacity,
              y: step2Y,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <HowItWorksStep2Section />
          </motion.div>
          
          {/* Step 3 - slides up from below */}
          <motion.div 
            style={{ 
              position: 'absolute',
              inset: 0,
              zIndex: 3,
              opacity: step3Opacity,
              y: step3Y,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <HowItWorksStep3Section />
          </motion.div>
          
          {/* Next Section - slides up from below and overlays Step 3 */}
          {nextSection && (
            <motion.div 
              style={{ 
                position: 'absolute',
                inset: 0,
                zIndex: 4,
                opacity: nextSectionOpacity,
                y: nextSectionY,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Wrapper to match height of other steps */}
              <div style={{
                height: 'clamp(450px, 70.83vh, 544px)',
                width: '100%',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {nextSection}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
