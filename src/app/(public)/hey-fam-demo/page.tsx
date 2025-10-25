'use client';

import React from 'react';
import { HeyFamSection } from '@/components/ui/organisms/HeyFamSection';

/**
 * Demo page for the Hey FAM section
 * Shows the influencer cards with platform filters
 */
export default function HeyFamDemoPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeyFamSection />
    </div>
  );
}

