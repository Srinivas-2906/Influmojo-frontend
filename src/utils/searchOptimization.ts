/**
 * Search Optimization Utilities
 * Based on Amazon, Swiggy, Myntra best practices
 */

// Synonym dictionary for better search matching
export const SYNONYMS: Record<string, string[]> = {
  // Creator types
  'creator': ['influencer', 'content creator', 'blogger', 'vlogger', 'youtuber', 'instagrammer'],
  'influencer': ['creator', 'content creator', 'blogger', 'social media star'],
  
  // Categories
  'fashion': ['style', 'apparel', 'clothing', 'outfit', 'wardrobe', 'trendy'],
  'beauty': ['makeup', 'cosmetics', 'skincare', 'glamour'],
  'food': ['cooking', 'culinary', 'recipe', 'chef', 'foodie', 'dining', 'cuisine'],
  'tech': ['technology', 'gadget', 'digital', 'it', 'software', 'hardware'],
  'fitness': ['gym', 'workout', 'exercise', 'health', 'wellness', 'training'],
  'travel': ['tourism', 'vacation', 'wanderlust', 'adventure', 'exploring'],
  'gaming': ['esports', 'gamer', 'streamer', 'game', 'gameplay'],
  
  // Price-related
  'budget': ['cheap', 'affordable', 'economical', 'low-cost', 'inexpensive'],
  'premium': ['expensive', 'high-end', 'luxury', 'top-tier', 'costly'],
  
  // Size-related
  'micro': ['small', 'tiny', 'mini', 'nano'],
  'macro': ['large', 'big', 'major'],
  'mega': ['celebrity', 'star', 'famous', 'viral'],
  
  // Platform variations
  'instagram': ['insta', 'ig', 'gram'],
  'youtube': ['yt', 'ytube'],
  'facebook': ['fb', 'meta'],
};

// Semantic keywords that map to filters
export const SEMANTIC_KEYWORDS = {
  // Price range mapping
  price: {
    'budget': '0-5000',
    'affordable': '0-5000',
    'cheap': '0-5000',
    'economical': '0-5000',
    'low-cost': '0-5000',
    'mid-range': '5000-15000',
    'moderate': '5000-15000',
    'premium': '30000-50000',
    'expensive': '30000-50000',
    'high-end': '30000-50000',
    'luxury': '50000+',
    'costly': '50000+',
  },
  
  // Follower range mapping
  followers: {
    'nano': { min: 1000, max: 5000 },
    'micro': { min: 1000, max: 10000 },
    'small': { min: 1000, max: 10000 },
    'rising': { min: 10000, max: 50000 },
    'growing': { min: 10000, max: 50000 },
    'medium': { min: 50000, max: 100000 },
    'established': { min: 100000, max: 500000 },
    'macro': { min: 100000, max: 500000 },
    'large': { min: 100000, max: 500000 },
    'mega': { min: 1000000, max: 10000000 },
    'celebrity': { min: 1000000, max: 10000000 },
    'viral': { min: 500000, max: 10000000 },
  },
  
  // Platform mapping
  platform: {
    'instagram': 'instagram',
    'insta': 'instagram',
    'ig': 'instagram',
    'gram': 'instagram',
    'youtube': 'youtube',
    'yt': 'youtube',
    'ytube': 'youtube',
    'facebook': 'facebook',
    'fb': 'facebook',
    'meta': 'facebook',
    'twitter': 'twitter',
    'x': 'twitter',
    'tiktok': 'tiktok',
  },
};

// System keywords to filter out from literal search
export const SYSTEM_KEYWORDS = [
  // Platforms
  'instagram', 'youtube', 'facebook', 'twitter', 'tiktok', 'insta', 'yt', 'fb', 'ig', 'gram',
  // Price terms
  'budget', 'affordable', 'cheap', 'premium', 'expensive', 'high-end', 'mid-range', 'moderate', 'luxury',
  // Size terms
  'micro', 'nano', 'rising', 'growing', 'macro', 'large', 'mega', 'celebrity', 'viral', 'small', 'medium',
  // Generic terms
  'creators', 'influencers', 'bloggers', 'content', 'influencer', 'blogger', 'vlogger',
  // Common words
  'the', 'and', 'for', 'with', 'in', 'at', 'from', 'to', 'on',
];

/**
 * Calculate Levenshtein distance for typo tolerance
 * Used for "Did you mean?" suggestions
 */
export function levenshteinDistance(str1: string, str2: string): number {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix: number[][] = [];

  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[len1][len2];
}

/**
 * Find "Did you mean?" suggestions
 */
export function findTypoSuggestions(
  query: string,
  validTerms: string[],
  maxDistance: number = 2
): string[] {
  const queryLower = query.toLowerCase();
  const suggestions: Array<{ term: string; distance: number }> = [];

  for (const term of validTerms) {
    const distance = levenshteinDistance(queryLower, term.toLowerCase());
    if (distance > 0 && distance <= maxDistance) {
      suggestions.push({ term, distance });
    }
  }

  // Sort by distance (closest first)
  return suggestions
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
    .map(s => s.term);
}

/**
 * Expand query with synonyms
 */
export function expandWithSynonyms(query: string): string[] {
  const words = query.toLowerCase().split(' ');
  const expanded = new Set<string>([query.toLowerCase()]);

  words.forEach(word => {
    // Check if word has synonyms
    for (const [key, synonyms] of Object.entries(SYNONYMS)) {
      if (key === word || synonyms.includes(word)) {
        // Add all synonyms to search
        expanded.add(key);
        synonyms.forEach(syn => expanded.add(syn));
      }
    }
  });

  return Array.from(expanded);
}

/**
 * Extract structured filters from natural language query
 */
export interface ExtractedFilters {
  platform?: string;
  priceRange?: string;
  followerRange?: { min: number; max: number };
  location?: string;
  categories?: string[];
  keywords: string[];
  autoDetected: Array<{ type: string; value: string; source: string }>;
}

export function extractFiltersFromQuery(query: string): ExtractedFilters {
  const queryLower = query.toLowerCase();
  const result: ExtractedFilters = {
    keywords: [],
    autoDetected: [],
  };

  // Detect platform
  for (const [keyword, platform] of Object.entries(SEMANTIC_KEYWORDS.platform)) {
    if (queryLower.includes(keyword)) {
      result.platform = platform;
      result.autoDetected.push({
        type: 'platform',
        value: platform,
        source: keyword
      });
      break;
    }
  }

  // Detect price range
  for (const [keyword, priceRange] of Object.entries(SEMANTIC_KEYWORDS.price)) {
    if (queryLower.includes(keyword)) {
      result.priceRange = priceRange;
      result.autoDetected.push({
        type: 'price',
        value: priceRange,
        source: keyword
      });
      break;
    }
  }

  // Detect follower range
  for (const [keyword, range] of Object.entries(SEMANTIC_KEYWORDS.followers)) {
    if (queryLower.includes(keyword)) {
      result.followerRange = range;
      result.autoDetected.push({
        type: 'followers',
        value: `${range.min}-${range.max}`,
        source: keyword
      });
      break;
    }
  }

  // Extract keywords (filter out system keywords)
  const words = queryLower.split(' ').filter(word => 
    word.length > 2 && !SYSTEM_KEYWORDS.includes(word)
  );
  
  result.keywords = words;

  return result;
}

/**
 * Highlight search terms in text
 * Returns HTML string that can be used with dangerouslySetInnerHTML
 */
export function highlightText(text: string, query: string): string {
  if (!query) return text;

  const words = query.toLowerCase().split(' ').filter(w => w.length > 2);
  let highlightedText = text;

  words.forEach(word => {
    const regex = new RegExp(`(${word})`, 'gi');
    highlightedText = highlightedText.replace(
      regex,
      '<mark class="bg-yellow-200 px-1 rounded">$1</mark>'
    );
  });

  return highlightedText;
}

/**
 * Format search result count (Amazon-style)
 */
export function formatResultCount(count: number, searchTime?: number): string {
  let text = `${count.toLocaleString()} ${count === 1 ? 'result' : 'results'}`;
  
  if (searchTime !== undefined) {
    text += ` (${searchTime.toFixed(2)}s)`;
  }
  
  return text;
}

/**
 * Get search suggestions based on partial query
 */
export function getSearchSuggestions(
  query: string,
  allCreators: any[],
  limit: number = 5
): {
  creators: any[];
  categories: string[];
  keywords: string[];
} {
  const queryLower = query.toLowerCase();
  
  // Expand with synonyms
  const expandedQueries = expandWithSynonyms(query);
  
  // Find matching creators
  const matchingCreators = allCreators.filter(creator => 
    expandedQueries.some(q => 
      creator.name?.toLowerCase().includes(q) ||
      creator.bio?.toLowerCase().includes(q) ||
      creator.categories?.some((cat: string) => cat.toLowerCase().includes(q))
    )
  ).slice(0, limit);

  // Find matching categories
  const allCategories = ['Fashion', 'Beauty', 'Food', 'Tech', 'Fitness', 'Travel', 'Gaming'];
  const matchingCategories = allCategories.filter(cat =>
    expandedQueries.some(q => cat.toLowerCase().includes(q))
  );

  // Extract meaningful keywords
  const keywords = expandedQueries.filter(q => q.length > 3);

  return {
    creators: matchingCreators,
    categories: matchingCategories,
    keywords
  };
}

