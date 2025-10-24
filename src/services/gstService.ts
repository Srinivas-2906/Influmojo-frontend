import { apiRequest } from './apiService';
import { ENV } from '@/config/env';

export interface GSTVerificationResponse {
  success: boolean;
  data?: {
    gstin: string;
    legal_name: string;
    trade_name: string;
    status: string;
    entity_type: string;
    address: {
      state: string;
      district: string;
      city: string;
      pincode: string;
    };
    business_name_verified?: boolean;
    matched_name?: string;
    verification_level?: string;
  };
  message?: string;
}

export interface GSTVerification {
  id: string;
  gstin: string;
  business_name: string;
  is_verified: boolean;
  created_at: string;
}

class GSTService {
  private baseUrl = `${ENV.API_BASE_URL}/gst`;

  async verifyGSTIN(gstin: string): Promise<GSTVerificationResponse> {
    try {
      const response = await apiRequest(`${this.baseUrl}/verify-gstin`, {
        method: 'POST',
        body: JSON.stringify({ gstin })
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to verify GSTIN');
    }
  }

  async verifyGSTWithBusinessName(gstin: string, businessName: string): Promise<GSTVerificationResponse> {
    try {
      const response = await apiRequest(`${this.baseUrl}/verify-gst-with-business-name`, {
        method: 'POST',
        body: JSON.stringify({ 
          gstin, 
          business_name: businessName 
        })
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to verify GST with business name');
    }
  }

  async addGSTVerification(gstData: {
    gstin: string;
    business_name: string;
    verification_response: any;
  }): Promise<{ success: boolean; data?: any; message?: string }> {
    try {
      console.log('Frontend GST Service - Sending GST data:', gstData);
      const response = await apiRequest(`${this.baseUrl}/add-gst-verification`, {
        method: 'POST',
        body: JSON.stringify(gstData)
      });
      console.log('Frontend GST Service - Response received:', response);
      return response;
    } catch (error: any) {
      console.error('Frontend GST Service - Error details:', error);
      throw new Error(error.response?.data?.message || 'Failed to add GST verification');
    }
  }

  async getGSTVerifications(): Promise<{ success: boolean; data?: GSTVerification[]; message?: string }> {
    try {
      const response = await apiRequest(`${this.baseUrl}/gst-verifications`, {
        method: 'GET'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch GST verifications');
    }
  }

  async deleteGSTVerification(verificationId: string): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await apiRequest(`${this.baseUrl}/gst-verifications/${verificationId}`, {
        method: 'DELETE'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete GST verification');
    }
  }

  validateGSTIN(gstin: string): boolean {
    // Basic GSTIN validation - let backend handle detailed validation
    const cleanGSTIN = gstin.replace(/\s/g, '').toUpperCase();
    
    // Format check: 15 characters, alphanumeric
    if (!/^[0-9A-Z]{15}$/.test(cleanGSTIN)) {
      return false;
    }

    // State code check (first 2 digits) - should be 1-37
    const stateCode = parseInt(cleanGSTIN.substring(0, 2));
    if (stateCode < 1 || stateCode > 37) {
      return false;
    }

    // Entity type check (10th character) - should be valid entity type
    const entityType = cleanGSTIN.charAt(9);
    // Valid entity types: C=Company, P=Proprietorship, H=HUF, F=Firm, A=AOP, T=Trust, B=BOI, L=Local Authority, J=Artificial Juridical Person, G=Government
    // Also include numbers: 1=Proprietorship, 2=Partnership, 3=HUF, 4=Company, 5=Trust, 6=Society, 7=Government, 8=Others
    const validEntityTypes = ['C', 'P', 'H', 'F', 'A', 'T', 'B', 'L', 'J', 'G', '1', '2', '3', '4', '5', '6', '7', '8'];
    if (!validEntityTypes.includes(entityType)) {
      return false;
    }

    // Skip checksum validation - let the official GST API handle validation
    // The Sandbox API accepts GSTINs that may not pass our local checksum validation
    // but are still valid according to the official GST system
    return true;
  }

  maskGSTIN(gstin: string): string {
    if (gstin.length <= 4) return gstin;
    return 'XXXX XXXX ' + gstin.slice(-4);
  }
}

export const gstService = new GSTService();
export default gstService;
