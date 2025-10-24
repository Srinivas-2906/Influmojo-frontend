import { apiRequest } from './apiService';
import { ENV } from '@/config/env';

export interface IFSCVerificationResponse {
  success: boolean;
  data?: {
    bank_name: string;
    branch_name: string;
    city: string;
    state: string;
    address: string;
    ifsc: string;
    neft: boolean;
    imps: boolean;
    rtgs: boolean;
    upi: boolean;
  };
  message?: string;
}

export interface BankAccountVerificationResponse {
  success: boolean;
  data?: {
    account_exists: boolean;
    name_at_bank: string;
    message: string;
    utr?: string;
    amount_deposited?: number;
    mode: 'penniless' | 'pennydrop';
  };
  message?: string;
}

export interface BankAccount {
  id: string;
  account_number: string;
  account_holder_name: string;
  ifsc_code: string;
  bank_name?: string;
  branch_name?: string;
  is_verified: boolean;
  created_at: string;
}

export interface KYCOption {
  id: string;
  title: string;
  description: string;
  status: 'available' | 'coming_soon';
  icon: string;
}

export interface KYCResponse {
  success: boolean;
  data?: any;
  message?: string;
}

class KYCService {
  private baseUrl = `${ENV.API_BASE_URL}/kyc`;

  async verifyIFSC(ifscCode: string): Promise<IFSCVerificationResponse> {
    try {
      const response = await apiRequest(`${this.baseUrl}/verify-ifsc`, {
        method: 'POST',
        body: JSON.stringify({ ifsc_code: ifscCode })
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to verify IFSC code');
    }
  }

  async verifyBankAccount(ifscCode: string, accountNumber: string): Promise<BankAccountVerificationResponse> {
    try {
      const response = await apiRequest(`${this.baseUrl}/verify-bank-account`, {
        method: 'POST',
        body: JSON.stringify({ 
          ifsc_code: ifscCode, 
          account_number: accountNumber 
        })
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to verify bank account');
    }
  }

  async addBankAccount(accountData: {
    account_number: string;
    account_holder_name: string;
    ifsc_code: string;
    bank_name?: string;
    branch_name?: string;
    verification_response: any;
  }): Promise<KYCResponse> {
    try {
      console.log('Frontend KYC Service - Sending account data:', accountData);
      const response = await apiRequest(`${this.baseUrl}/add-bank-account`, {
        method: 'POST',
        body: JSON.stringify(accountData)
      });
      console.log('Frontend KYC Service - Response received:', response);
      return response;
    } catch (error: any) {
      console.error('Frontend KYC Service - Error details:', error);
      throw new Error(error.response?.data?.message || 'Failed to add bank account');
    }
  }

  async getBankAccounts(): Promise<{ success: boolean; data?: BankAccount[]; message?: string }> {
    try {
      const response = await apiRequest(`${this.baseUrl}/bank-accounts`, {
        method: 'GET'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch bank accounts');
    }
  }

  async getKYCOptions(userType: string): Promise<{ success: boolean; data?: KYCOption[]; message?: string }> {
    try {
      const response = await apiRequest(`${this.baseUrl}/options?userType=${userType}`, {
        method: 'GET'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch KYC options');
    }
  }

  async deleteBankAccount(accountId: string): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${this.baseUrl}/bank-accounts/${accountId}`, {
        method: 'DELETE'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete bank account');
    }
  }

  maskAccountNumber(accountNumber: string): string {
    if (accountNumber.length <= 4) return accountNumber;
    return 'XXXX XXXX ' + accountNumber.slice(-4);
  }

  validateIFSC(ifscCode: string): boolean {
    // IFSC code format: 4 letters + 7 alphanumeric characters
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    return ifscRegex.test(ifscCode.toUpperCase());
  }

  validateAccountNumber(accountNumber: string): boolean {
    // Account number should be 9-18 digits
    const accountRegex = /^\d{9,18}$/;
    return accountRegex.test(accountNumber);
  }

  // Aadhaar methods
  async sendAadhaarOTP(aadhaarNumber: string): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/aadhaar/send-otp`, {
        method: 'POST',
        body: JSON.stringify({ aadhaar_number: aadhaarNumber })
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to send Aadhaar OTP');
    }
  }

  async verifyAadhaarOTP(aadhaarNumber: string, otp: string, referenceId: string): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/aadhaar/verify-otp`, {
        method: 'POST',
        body: JSON.stringify({ 
          aadhaar_number: aadhaarNumber,
          otp: otp,
          reference_id: referenceId
        })
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to verify Aadhaar OTP');
    }
  }

  async addAadhaarVerification(aadhaarData: {
    aadhaar_number: string;
    name: string;
    verification_response: any;
  }): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/aadhaar/add-aadhaar-verification`, {
        method: 'POST',
        body: JSON.stringify(aadhaarData)
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to add Aadhaar verification');
    }
  }

  async getAadhaarVerifications(): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/aadhaar/verifications`, {
        method: 'GET'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch Aadhaar verifications');
    }
  }

  async deleteAadhaarVerification(verificationId: string): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/aadhaar/verifications/${verificationId}`, {
        method: 'DELETE'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete Aadhaar verification');
    }
  }

  validateAadhaarNumber(aadhaarNumber: string): boolean {
    // Aadhaar number should be 12 digits
    const aadhaarRegex = /^\d{12}$/;
    return aadhaarRegex.test(aadhaarNumber);
  }

  maskAadhaarNumber(aadhaarNumber: string): string {
    if (aadhaarNumber.length < 8) return aadhaarNumber;
    return aadhaarNumber.substring(0, 4) + '****' + aadhaarNumber.substring(aadhaarNumber.length - 4);
  }

  // PAN methods
  async verifyPan(panData: {
    pan: string;
    name_as_per_pan: string;
    date_of_birth: string;
  }): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/pan/verify`, {
        method: 'POST',
        body: JSON.stringify(panData)
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to verify PAN');
    }
  }

  async addPanVerification(panData: {
    pan_number: string;
    name_as_per_pan: string;
    date_of_birth: string;
    verification_response: any;
  }): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/pan/add-pan-verification`, {
        method: 'POST',
        body: JSON.stringify(panData)
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to add PAN verification');
    }
  }

  async getPanVerifications(): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/pan/verifications`, {
        method: 'GET'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch PAN verifications');
    }
  }

  async deletePanVerification(verificationId: string): Promise<KYCResponse> {
    try {
      const response = await apiRequest(`${ENV.API_BASE_URL}/kyc/pan/verifications/${verificationId}`, {
        method: 'DELETE'
      });
      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete PAN verification');
    }
  }

  validatePanNumber(panNumber: string): boolean {
    // PAN format: 5 letters + 4 digits + 1 letter
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(panNumber.toUpperCase());
  }

  maskPanNumber(panNumber: string): string {
    if (panNumber.length < 5) return panNumber;
    return panNumber.substring(0, 2) + '****' + panNumber.substring(panNumber.length - 2);
  }
}

export const kycService = new KYCService();
export default kycService;
