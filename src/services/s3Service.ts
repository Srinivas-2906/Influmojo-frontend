// S3 upload service for webapp
// Replaces Cloudinary for cost-effective media storage

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE || process.env.NEXT_PUBLIC_API_URL || '/api';

export interface S3UploadResponse {
  success: boolean;
  data?: {
    profileImageUrl?: string;
    coverImageUrl?: string;
    mediaUrl?: string;
    uploadUrl?: string;
    key?: string;
    publicUrl?: string;
  };
  error?: string;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export const s3Service = {
  /**
   * Upload profile picture to S3
   */
  uploadProfilePicture: async (
    file: File,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<S3UploadResponse> => {
    try {
      const formData = new FormData();
      formData.append('profilePicture', file);

      const response = await fetch(`${API_BASE_URL}/s3/profile-picture`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('S3 profile picture upload error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  },

  /**
   * Upload cover image to S3
   */
  uploadCoverImage: async (
    file: File,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<S3UploadResponse> => {
    try {
      const formData = new FormData();
      formData.append('coverImage', file);

      const response = await fetch(`${API_BASE_URL}/s3/cover-image`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('S3 cover image upload error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  },

  /**
   * Upload portfolio item to S3
   */
  uploadPortfolioItem: async (
    file: File,
    metadata: {
      title?: string;
      description?: string;
      platform?: string;
      tags?: string[];
      is_featured?: boolean;
    } = {},
    onProgress?: (progress: UploadProgress) => void
  ): Promise<S3UploadResponse> => {
    try {
      const formData = new FormData();
      formData.append('portfolioItem', file);
      
      if (metadata.title) formData.append('title', metadata.title);
      if (metadata.description) formData.append('description', metadata.description);
      if (metadata.platform) formData.append('platform', metadata.platform);
      if (metadata.tags) formData.append('tags', JSON.stringify(metadata.tags));
      if (metadata.is_featured !== undefined) formData.append('is_featured', metadata.is_featured.toString());

      console.log('🔧 S3 Service API_BASE_URL:', API_BASE_URL);
      console.log('🔧 Portfolio upload URL:', `${API_BASE_URL}/s3/portfolio`);
      
      const response = await fetch(`${API_BASE_URL}/s3/portfolio`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('S3 portfolio upload error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  },

  /**
   * Generate presigned URL for direct upload
   */
  generatePresignedUrl: async (
    fileName: string,
    contentType: string,
    folder?: string
  ): Promise<S3UploadResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/s3/presigned-url`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName,
          contentType,
          folder
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate upload URL');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('S3 presigned URL error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate upload URL'
      };
    }
  },

  /**
   * Upload file directly to S3 using presigned URL
   */
  uploadToPresignedUrl: async (
    file: File,
    presignedUrl: string,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<boolean> => {
    try {
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable && onProgress) {
            const progress: UploadProgress = {
              loaded: event.loaded,
              total: event.total,
              percentage: Math.round((event.loaded / event.total) * 100)
            };
            onProgress(progress);
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status === 200) {
            resolve(true);
          } else {
            reject(new Error(`Upload failed with status: ${xhr.status}`));
          }
        });

        xhr.addEventListener('error', () => {
          reject(new Error('Upload failed'));
        });

        xhr.open('PUT', presignedUrl);
        xhr.setRequestHeader('Content-Type', file.type);
        xhr.send(file);
      });
    } catch (error) {
      console.error('Direct S3 upload error:', error);
      return false;
    }
  },

  /**
   * Delete file from S3
   */
  deleteFile: async (key: string): Promise<S3UploadResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/s3/file/${encodeURIComponent(key)}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Delete failed');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('S3 delete error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Delete failed'
      };
    }
  },

  /**
   * Get optimized URL for display (S3 URLs are already optimized)
   */
  getOptimizedUrl: (url: string, options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: string;
  } = {}): string => {
    // For S3, we can use CloudFront or S3's built-in image optimization
    // For now, return the original URL
    return url;
  },

  /**
   * Get thumbnail URL for portfolio items
   */
  getThumbnailUrl: (url: string, width: number = 300, height: number = 200): string => {
    // For S3, we can implement thumbnail generation or use CloudFront
    // For now, return the original URL
    return url;
  }
};

export default s3Service;
