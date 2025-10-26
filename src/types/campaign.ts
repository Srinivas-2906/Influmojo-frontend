export interface Campaign {
  id: number | string;
  title: string;
  brand: string;
  location: string;
  description: string;
  influencerImage: string;
  budgetMin: number;
  budgetMax: number;
  currency: string;
  duration: string;
  applied: number;
  isTrending?: boolean;
  isLiked?: boolean;
}

export interface AvailableCampaignsSectionProps {
  onViewAll?: () => void;
  onApply?: (campaignId: number | string) => void;
  onView?: (campaignId: number | string) => void;
  onToggleLike?: (campaignId: number | string) => void;
  className?: string;
}

export interface CampaignCardProps {
  campaign: Campaign;
  onApply?: (campaignId: number | string) => void;
  onView?: (campaignId: number | string) => void;
  onToggleLike?: (campaignId: number | string) => void;
  className?: string;
}

