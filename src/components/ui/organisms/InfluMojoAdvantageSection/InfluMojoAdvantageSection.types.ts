import { LucideIcon } from 'lucide-react';

export type AdvantageMediaType = 'image' | 'video' | 'placeholder';

export interface AdvantageStep {
  id: string;
  title: string;
  eyebrow?: string;
  description: string;
  icon: LucideIcon | string; // Can be a LucideIcon component or image path
  media?: {
    type: AdvantageMediaType;
    src?: string;
    poster?: string;
    alt?: string;
    accentColor?: string;
  };
}

export interface InfluMojoAdvantageSectionProps {
  className?: string;
  steps?: AdvantageStep[];
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  onSecondaryCta?: () => void;
  identityLabel?: string; // "I am a Brand" or "I'm an Influencer"
  mainHeading?: string; // "The InfluMojo Advantage"
  subHeading?: string; // "Collaborate in Seconds."
}
