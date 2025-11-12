/**
 * StatItem - Individual statistic data
 */
export interface StatItem {
  /** The numeric value (e.g., "10k+", "15K+") */
  value: string;
  /** The label/description (e.g., "Influencers", "Campaigns") */
  label: string;
  /** Optional text color (hex code) */
  color?: string;
  /** Optional label color override */
  labelColor?: string;
}

/**
 * StatsSectionProps - Props for the StatsSection component
 */
export interface StatsSectionProps {
  /** Array of statistics to display */
  stats?: StatItem[];
  /** Optional className for additional styling */
  className?: string;
}
