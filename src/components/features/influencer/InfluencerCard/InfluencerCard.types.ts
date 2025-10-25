export interface InfluencerCardProps {
  mediaUrl: string;
  mediaType?: 'image' | 'gif' | 'video';
  title: string;
  category: string;
  creatorName: string;
  likes: number;
  views: number;
  profileImage?: string;
  className?: string;
}

