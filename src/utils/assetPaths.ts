/**
 * Smart asset path utility for handling converted vs original assets
 */

// Environment configuration
const USE_CONVERTED_ASSETS = process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_USE_CONVERTED_ASSETS === 'true';

// Get the latest converted folder
function getLatestConvertedFolder(): string | null {
  if (typeof window === 'undefined') {
    // Server-side: use fs to find latest converted folder
    try {
      const fs = require('fs');
      const path = require('path');
      const publicDir = path.join(process.cwd(), 'public');
      const files = fs.readdirSync(publicDir);
      
      const convertedFolders = files
        .filter((file: string) => file.startsWith('converted-'))
        .sort()
        .reverse(); // Newest first
      
      return convertedFolders.length > 0 ? convertedFolders[0] : null;
    } catch (error) {
      console.warn('Could not find converted folder:', error);
      return null;
    }
  }
  
  // Client-side: we'll need to pass this from the server
  return null;
}

/**
 * Get the appropriate asset path (converted or original)
 */
export function getAssetPath(originalPath: string): string {
  // Remove leading slash if present
  const cleanPath = originalPath.startsWith('/') ? originalPath.slice(1) : originalPath;
  
  if (!USE_CONVERTED_ASSETS) {
    return `/${cleanPath}`;
  }
  
  // Try to get converted version
  const convertedFolder = getLatestConvertedFolder();
  if (convertedFolder) {
    // Check if this is an image that should be converted
    const imageExtensions = ['.png', '.jpg', '.jpeg'];
    const videoExtensions = ['.mp4', '.avi', '.mov', '.mkv'];
    const ext = cleanPath.toLowerCase().substring(cleanPath.lastIndexOf('.'));
    
    if (imageExtensions.includes(ext)) {
      // Convert to WebP
      const webpPath = cleanPath.replace(ext, '.webp');
      return `/${convertedFolder}/${webpPath}`;
    } else if (videoExtensions.includes(ext)) {
      // Convert to WebM
      const webmPath = cleanPath.replace(ext, '.webm');
      return `/${convertedFolder}/${webmPath}`;
    } else {
      // Copy as-is
      return `/${convertedFolder}/${cleanPath}`;
    }
  }
  
  // Fallback to original
  return `/${cleanPath}`;
}

/**
 * Get multiple asset paths (useful for responsive images)
 */
export function getResponsiveAssetPaths(basePath: string): {
  original: string;
  webp?: string;
  webm?: string;
} {
  const cleanPath = basePath.startsWith('/') ? basePath.slice(1) : basePath;
  const ext = cleanPath.toLowerCase().substring(cleanPath.lastIndexOf('.'));
  
  const result: any = {
    original: `/${cleanPath}`
  };
  
  if (USE_CONVERTED_ASSETS) {
    const convertedFolder = getLatestConvertedFolder();
    if (convertedFolder) {
      if (['.png', '.jpg', '.jpeg'].includes(ext)) {
        result.webp = `/${convertedFolder}/${cleanPath.replace(ext, '.webp')}`;
      } else if (['.mp4', '.avi', '.mov', '.mkv'].includes(ext)) {
        result.webm = `/${convertedFolder}/${cleanPath.replace(ext, '.webm')}`;
      }
    }
  }
  
  return result;
}

/**
 * Check if converted assets are available
 */
export function hasConvertedAssets(): boolean {
  return USE_CONVERTED_ASSETS && getLatestConvertedFolder() !== null;
}

/**
 * Get the converted folder name (for debugging)
 */
export function getConvertedFolderName(): string | null {
  return getLatestConvertedFolder();
}
