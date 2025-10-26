import { API_ENDPOINTS, ENV } from '@/config/env';
import { loadRuntimeConfig } from './runtimeConfig';

export interface FacebookAuthResult {
  success: boolean;
  user?: {
    id: string;
    name: string;
    email?: string;
    picture?: {
      data: {
        url: string;
      };
    };
  };
  accessToken?: string;
  error?: string;
}

export interface FacebookConnectionData {
  connected: boolean;
  name?: string;
  profile_picture_url?: string;
  page_name?: string;
  page_category?: string;
  followers_count?: number;
  token_expires_at?: string;
  connected_at?: string;
  last_updated?: string;
}

export interface InstagramConnectionData {
  connected: boolean;
  username?: string;
  name?: string;
  profile_picture_url?: string;
  followers_count?: number;
  follows_count?: number;
  media_count?: number;
  token_expires_at?: string;
  connected_at?: string;
  last_updated?: string;
}

export interface ConnectionsData {
  facebook: FacebookConnectionData;
  instagram: InstagramConnectionData;
}

class FacebookAuthService {
  private isInitialized = false;
  private appId: string = '';

  constructor() {
    this.initializeFacebookAuth();
  }

  private async initializeFacebookAuth() {
    if (typeof window === 'undefined' || this.isInitialized) return;

    // Load runtime config to get Facebook App ID
    try {
      const config = await loadRuntimeConfig();
      this.appId = config?.FACEBOOK_APP_ID || '';
    } catch (error) {
      console.warn('⚠️ Failed to load runtime config, falling back to build-time config:', error);
      this.appId = ENV.FACEBOOK_APP_ID || '';
    }

    // Check if Facebook App ID is configured
    if (!this.appId || this.appId === 'your-meta-app-id') {
      console.error('❌ Facebook App ID is not configured. Please add FACEBOOK_APP_ID to your environment variables.');
      console.error('Current Facebook App ID:', this.appId);
      console.error('Please check your environment configuration.');
      return;
    }

    console.log('✅ Facebook App ID configured:', this.appId);
    console.log('🌐 Current origin:', window.location.origin);

    // Load Facebook SDK
    const script = document.createElement('script');
    script.src = 'https://connect.facebook.net/en_US/sdk.js';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      this.isInitialized = true;
      console.log('✅ Facebook SDK loaded successfully');
    };
    script.onerror = () => {
      console.error('❌ Failed to load Facebook SDK');
    };
    document.head.appendChild(script);
  }

  async connect(): Promise<FacebookAuthResult> {
    // Check if Facebook App ID is configured
    if (!this.appId || this.appId === 'your-meta-app-id') {
      return {
        success: false,
        error: 'Facebook App ID is not configured. Please contact support.'
      };
    }

    return new Promise((resolve) => {
      if (!window.FB) {
        resolve({
          success: false,
          error: 'Facebook SDK not available'
        });
        return;
      }

      try {
        // Initialize Facebook SDK
        window.FB.init({
          appId: this.appId,
          cookie: true,
          xfbml: true,
          version: 'v18.0'
        });

        // Login with Facebook - using the same scopes as mobile app
        window.FB.login((response: any) => {
          if (response.authResponse) {
            // Get user info
            window.FB.api('/me', { fields: 'id,name,email,picture' }, (userInfo: any) => {
              resolve({
                success: true,
                user: userInfo,
                accessToken: response.authResponse.accessToken
              });
            });
          } else {
            resolve({
              success: false,
              error: 'Facebook login was cancelled or failed'
            });
          }
        }, { 
          scope: 'email,public_profile,pages_show_list,pages_read_engagement,pages_manage_metadata' 
        });
      } catch (error) {
        resolve({
          success: false,
          error: error instanceof Error ? error.message : 'Facebook login failed'
        });
      }
    });
  }

  // Get Facebook connection status and data
  async getConnectionStatus(userId: string): Promise<FacebookConnectionData> {
    try {
      const response = await fetch(`${API_ENDPOINTS.FACEBOOK_SUMMARY}?userId=${encodeURIComponent(userId)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          return { connected: false };
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.data) {
        return {
          connected: true,
          name: data.data.name,
          profile_picture_url: data.data.profile_picture_url,
          page_name: data.data.page_name,
          page_category: data.data.page_category,
          followers_count: data.data.followers_count,
          token_expires_at: data.data.token_expires_at,
          connected_at: data.data.connected_at,
          last_updated: data.data.last_updated,
        };
      }

      return { connected: false };
    } catch (error) {
      console.error('Error fetching Facebook connection status:', error);
      return { connected: false };
    }
  }

  // Get Instagram connection status and data
  async getInstagramConnectionStatus(userId: string): Promise<InstagramConnectionData> {
    try {
      const response = await fetch(`${API_ENDPOINTS.INSTAGRAM_SUMMARY}?userId=${encodeURIComponent(userId)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          return { connected: false };
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.data) {
        return {
          connected: true,
          username: data.data.username,
          name: data.data.name,
          profile_picture_url: data.data.profile_picture_url,
          followers_count: data.data.followers_count,
          follows_count: data.data.follows_count,
          media_count: data.data.media_count,
          token_expires_at: data.data.token_expires_at,
          connected_at: data.data.connected_at,
          last_updated: data.data.last_updated,
        };
      }

      return { connected: false };
    } catch (error) {
      console.error('Error fetching Instagram connection status:', error);
      return { connected: false };
    }
  }

  // Get all connections status
  async getAllConnections(userId: string): Promise<ConnectionsData> {
    const [facebook, instagram] = await Promise.all([
      this.getConnectionStatus(userId),
      this.getInstagramConnectionStatus(userId)
    ]);

    return {
      facebook,
      instagram
    };
  }

  // Disconnect Facebook
  async disconnect(userId: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_ENDPOINTS.FACEBOOK_DISCONNECT}?userId=${encodeURIComponent(userId)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.success || false;
    } catch (error) {
      console.error('Error disconnecting Facebook:', error);
      return false;
    }
  }

  // Delete Meta data
  async deleteMetaData(userId: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_ENDPOINTS.DELETE_META_DATA}?userId=${encodeURIComponent(userId)}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.success || false;
    } catch (error) {
      console.error('Error deleting Meta data:', error);
      return false;
    }
  }

  // Get Facebook login URL for OAuth flow
  async getLoginUrl(userId: string, returnTo?: string): Promise<string | null> {
    try {
      const params = new URLSearchParams({
        userId: userId,
        ...(returnTo && { return_to: returnTo })
      });

      const response = await fetch(`${API_ENDPOINTS.FACEBOOK_LOGIN_URL}?${params}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.url || null;
    } catch (error) {
      console.error('Error getting Facebook login URL:', error);
      return null;
    }
  }

  // Get Instagram login URL for OAuth flow
  async getInstagramLoginUrl(userId: string, returnTo?: string): Promise<string | null> {
    try {
      const params = new URLSearchParams({
        userId: userId,
        ...(returnTo && { return_to: returnTo })
      });

      const response = await fetch(`${API_ENDPOINTS.INSTAGRAM_LOGIN_URL}?${params}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.url || null;
    } catch (error) {
      console.error('Error getting Instagram login URL:', error);
      return null;
    }
  }
}

// Extend Window interface for Facebook SDK
declare global {
  interface Window {
    FB: any;
  }
}

// Export singleton instance
export const facebookAuthService = typeof window !== 'undefined' ? new FacebookAuthService() : null as any;
export default facebookAuthService;