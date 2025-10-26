export interface FeaturedInfluencerCardProps {
  mediaUrl: string;
  mediaType?: 'image' | 'video' | 'gif';
  title: string;
  category: string;
  creatorName: string;
  likes: number;
  views: number;
  platform: 'instagram' | 'facebook' | 'youtube' | 'linkedin';
  profileImage?: string;
  className?: string;
}

