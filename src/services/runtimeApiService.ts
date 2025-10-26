import { loadRuntimeConfig } from '@/services/runtimeConfig';
import { buildApiUrl } from '@/utils/apiUrlBuilder';

// Runtime API service that loads configuration dynamically
export class RuntimeApiService {
  private async getApiUrl(): Promise<string> {
    const config = await loadRuntimeConfig();
    return config?.API_URL || '';
  }

  async googleLogin(idToken: string) {
    console.log('🔄 Google login API called (runtime config)');
    console.log('🔑 ID token preview:', idToken.substring(0, 50) + '...');
    
    try {
      const apiUrl = await this.getApiUrl();
      const endpoint = buildApiUrl(apiUrl, '/auth/google-login');
      
      const requestBody = { idToken };
      console.log('📤 Request body:', requestBody);
      console.log('🌐 API endpoint:', endpoint);
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });
      
      console.log('🔍 Google login response status:', response.status);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ Google login failed:', errorData);
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Google login successful:', data);
      
      return data;
    } catch (error) {
      console.error('❌ Google login request failed:', error);
      throw error;
    }
  }

  async sendOTP(phone: string) {
    console.log('📱 Sending OTP request for phone:', phone);
    
    try {
      const apiUrl = await this.getApiUrl();
      const endpoint = buildApiUrl(apiUrl, '/auth/send-phone-verification-code');
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('❌ Send OTP request failed:', error);
      throw error;
    }
  }

  async verifyOTP(phone: string, code: string) {
    console.log('🔐 Verifying OTP for phone:', phone);
    
    try {
      const apiUrl = await this.getApiUrl();
      const endpoint = buildApiUrl(apiUrl, '/auth/verify-phone-code');
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, code }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('❌ Verify OTP request failed:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const runtimeApiService = new RuntimeApiService();
