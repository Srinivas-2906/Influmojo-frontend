export type Platform = 'youtube' | 'instagram' | 'facebook' | 'linkedin';

export interface PlatformFilterProps {
  selectedPlatform?: Platform;
  onPlatformChange?: (platform: Platform) => void;
  className?: string;
}

