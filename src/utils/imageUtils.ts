/**
 * Utility functions for handling and optimizing image URLs
 */

/**
 * Upgrades Google profile image URLs to higher resolution
 * Transforms =s96-c to =s400-c for better quality on cards
 */
export function upgradeGoogleImageSize(url: string | null | undefined, size: number = 400): string | null {
  if (!url) return null;
  
  // Check if it's a Google profile image URL
  if (url.includes('googleusercontent.com') && url.includes('=s')) {
    // Replace the size parameter (e.g., =s96-c to =s400-c)
    return url.replace(/=s\d+-c/, `=s${size}-c`);
  }
  
  return url;
}

/**
 * Gets a fallback image URL for avatars
 */
export function getAvatarFallback(): string {
  return '/assets/media/images/onboarding1.png';
}

/**
 * Ensures image URL is valid and returns fallback if not
 */
export function ensureValidImageUrl(url: string | null | undefined, fallback: string = getAvatarFallback()): string {
  if (!url || url.trim() === '') {
    return fallback;
  }
  return url;
}

