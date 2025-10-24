import { API_ENDPOINTS, ENV } from '@/config/env';
import { loadRuntimeConfig } from '@/services/runtimeConfig';

// JSON validation helper
const isJson = (str: unknown): boolean => {
  if (typeof str !== 'string') return false;
  try {
    const result = JSON.parse(str);
    return typeof result === 'object' || Array.isArray(result);
  } catch (e) {
    return false;
  }
};

// Safe JSON parse helper
const safeJsonParse = (str: unknown, fallback: unknown = null) => {
  if (!str) return fallback;
  if (typeof str === 'object' && str !== null) return str;
  if (!isJson(str)) return fallback;
  
  try {
    return JSON.parse(str as string);
  } catch (e) {
    console.warn('Failed to parse JSON:', str);
    return fallback;
  }
};

// Get runtime API URL
const getRuntimeApiUrl = async (): Promise<string> => {
  try {
    const config = await loadRuntimeConfig();
    return config?.API_URL || process.env.NEXT_PUBLIC_API_BASE || '/api';
  } catch (error) {
    console.warn('[apiService] Failed to load runtime config, falling back to build-time config:', error);
    // Use staging-safe default instead of localhost
    return process.env.NEXT_PUBLIC_API_BASE || '/api';
  }
};

// Get stored token
const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('token');
  
  // Debug: Log token content
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('[apiService] JWT token payload:', payload);
    } catch (error) {
      console.error('[apiService] Failed to decode JWT token:', error);
    }
  }
  
  return token;
};

// Set stored token
const setToken = (token: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('token', token);
};

// Clear stored token
const clearToken = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('token');
};

// Validate token format and expiration
const validateToken = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const token = localStorage.getItem('token');
  if (!token) return false;
  
  // Basic JWT format validation
  if (token.split('.').length !== 3) {
    console.error('[apiService] Invalid token format');
    clearToken();
    return false;
  }
  
  // Check if token is expired (basic check)
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Math.floor(Date.now() / 1000);
    
    if (payload.exp && payload.exp < currentTime) {
      console.error('[apiService] Token expired');
      handleTokenExpiration();
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('[apiService] Token validation error:', error);
    clearToken();
    return false;
  }
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return validateToken();
};

// Check if token needs refresh (expires within 1 hour)
export const shouldRefreshToken = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const token = localStorage.getItem('token');
  if (!token) return false;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Math.floor(Date.now() / 1000);
    const oneHour = 60 * 60;
    
    // Check if token expires within 1 hour
    return payload.exp && (payload.exp - currentTime) < oneHour;
  } catch (error) {
    console.error('[apiService] Error checking token refresh:', error);
    return false;
  }
};

// Handle token expiration gracefully
export const handleTokenExpiration = () => {
  console.log('[apiService] Token expired, redirecting to login');
  clearToken();
  
  if (typeof window !== 'undefined') {
    // Show a user-friendly message
    alert('Your session has expired. Please sign in again.');
    // Redirect to login
    window.location.href = '/login';
  }
};

// Get current user info from token
export const getCurrentUser = () => {
  if (typeof window === 'undefined') return null;
  
  const token = localStorage.getItem('token');
  if (!token) return null;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {
      id: payload.userId || payload.id,
      email: payload.email,
      user_type: payload.user_type
    };
  } catch (error) {
    console.error('[apiService] Error parsing user from token:', error);
    return null;
  }
};

// Check if backend is accessible
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${ENV.API_BASE_URL}/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (response.ok) {
      console.log('[apiService] Backend health check: OK');
      return true;
    } else {
      console.error('[apiService] Backend health check: Failed with status', response.status);
      return false;
    }
  } catch (error) {
    console.error('[apiService] Backend health check: Network error', error);
    return false;
  }
};

// Public API request helper (no authentication required)
export const publicApiRequest = async (endpoint: string, options: RequestInit = {}) => {
  // Get runtime API URL
  const apiUrl = await getRuntimeApiUrl();
  
  // Build full URL with same-origin safety:
  // - Absolute http(s) URL: use as-is
  // - Leading '/': treat as same-origin absolute path; do not prepend base
  // - Otherwise: prepend runtime API base
  let fullUrl: string;
  if (endpoint.startsWith('http')) {
    // Use absolute URLs as-is
    fullUrl = endpoint;
  } else if (endpoint.startsWith('/')) {
    // Use relative paths as-is (for same-origin routing)
    fullUrl = endpoint;
  } else {
    // Prepend API base for relative endpoints
    fullUrl = `${apiUrl}${endpoint}`;
  }
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    console.log('[publicApiRequest] Making request to:', fullUrl);
    console.log('[publicApiRequest] Request body:', options.body);
    
    const response = await fetch(fullUrl, config);
    let data;
    const contentType = response.headers.get('content-type');
    
    const responseText = await response.text();
    
    if (contentType && contentType.includes('application/json')) {
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('[apiService] JSON parse error:', parseError);
        throw new Error(`Invalid JSON response: ${responseText.substring(0, 100)}`);
      }
    } else {
      throw new Error(`Non-JSON response: ${responseText.substring(0, 100)}`);
    }

    if (!response.ok) {
      console.error('[publicApiRequest] Error response:', data);
      // Include validation details if available
      const errorMessage = data.error || data.message || `HTTP error! status: ${response.status}`;
      const validationDetails = data.details ? ` - ${JSON.stringify(data.details)}` : '';
      throw new Error(errorMessage + validationDetails);
    }

    return data;
  } catch (error) {
    console.error('[apiService] Public request failed:', error);
    
    // Handle network errors gracefully
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('[apiService] Network error - backend may be unavailable');
      throw new Error('Network error: Unable to connect to the server. Please check your internet connection and try again.');
    }
    
    throw error;
  }
};

// API request helper (requires authentication)
export const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  // Validate token before making request
  if (!validateToken()) {
    throw new Error('Authentication token is invalid or expired. Please sign in again.');
  }
  
  const token = getToken();
  
  // Get runtime API URL
  const apiUrl = await getRuntimeApiUrl();
  
  // Build full URL with same-origin safety:
  // - Absolute http(s) URL: use as-is
  // - Leading '/': treat as same-origin absolute path; do not prepend base
  // - Otherwise: prepend runtime API base
  let fullUrl: string;
  if (endpoint.startsWith('http')) {
    // Use absolute URLs as-is
    fullUrl = endpoint;
  } else if (endpoint.startsWith('/')) {
    // Use relative paths as-is (for same-origin routing)
    fullUrl = endpoint;
  } else {
    // Prepend API base for relative endpoints
    fullUrl = `${apiUrl}${endpoint}`;
  }
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(fullUrl, config);
    let data;
    const contentType = response.headers.get('content-type');
    
    const responseText = await response.text();
    
    if (contentType && contentType.includes('application/json')) {
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('[apiService] JSON parse error:', parseError);
        throw new Error(`Invalid JSON response: ${responseText.substring(0, 100)}`);
      }
    } else {
      throw new Error(`Non-JSON response: ${responseText.substring(0, 100)}`);
    }

    // Handle authentication errors
    if (response.status === 401 || response.status === 403) {
      console.error('[apiService] Authentication error:', response.status, data);
      // Clear invalid token
      clearToken();
      
      // If this is a browser environment, redirect to login
      if (typeof window !== 'undefined') {
        console.log('[apiService] Redirecting to login due to authentication error');
        // Use a small delay to allow the error to be handled by the caller
        setTimeout(() => {
          window.location.href = '/login';
        }, 100);
      }
      
      throw new Error(`Authentication failed: ${data.message || 'Unauthorized'}`);
    }

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('[apiService] Request failed:', error);
    
    // Handle network errors gracefully
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('[apiService] Network error - backend may be unavailable');
      throw new Error('Network error: Unable to connect to the server. Please check your internet connection and try again.');
    }
    
    throw error;
  }
};

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await apiRequest(API_ENDPOINTS.LOGIN, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (response.token) {
      setToken(response.token);
    }
    
    return response;
  },

  signup: async (userData: {
    email: string;
    password: string;
    fullName: string;
    userType: string;
    phone?: string;
  }) => {
    const response = await apiRequest(API_ENDPOINTS.SIGNUP, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    if (response.token) {
      setToken(response.token);
    }
    
    return response;
  },

  // Google OAuth
  googleAuth: async (idToken: string, isSignup: boolean = false, userType: string = 'creator') => {
    console.log('🔄 Google auth API called with:', { isSignup, userType });
    console.log('🔑 ID token preview:', idToken.substring(0, 50) + '...');
    
    // Use the correct field name that the backend expects
    try {
      const requestBody = { idToken, user_type: userType };
      console.log('📤 Request body:', requestBody);
      console.log('🌐 API endpoint:', API_ENDPOINTS.GOOGLE_AUTH);
      
      const response = await fetch(API_ENDPOINTS.GOOGLE_AUTH, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });
      
      console.log('🔍 Google auth response status:', response.status);
      console.log('🔍 Google auth response headers:', response.headers);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ Google auth failed:', errorData);
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Google auth successful:', data);
      
      if (data.token) {
        console.log('🔑 Storing JWT token from Google auth');
        setToken(data.token);
        
        // Verify token was stored
        const storedToken = localStorage.getItem('token');
        console.log('🔍 Token stored successfully:', storedToken ? 'Yes' : 'No');
      } else {
        console.warn('⚠️ No token received in Google auth response');
      }
      
      return data;
    } catch (error) {
      console.error('❌ Google auth request failed:', error);
      throw error;
    }
  },

  // Google OAuth Signup (new users only)
  googleSignup: async (idToken: string, userType: string = 'creator') => {
    console.log('🔄 Google signup API called with:', { userType });
    console.log('🔑 ID token preview:', idToken.substring(0, 50) + '...');
    
    try {
      const requestBody = { idToken, user_type: userType };
      console.log('📤 Request body:', requestBody);
      console.log('🌐 API endpoint:', API_ENDPOINTS.GOOGLE_SIGNUP);
      
      const response = await fetch(API_ENDPOINTS.GOOGLE_SIGNUP, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });
      
      console.log('🔍 Google signup response status:', response.status);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ Google signup failed:', errorData);
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Google signup successful:', data);
      
      if (data.token) {
        console.log('🔑 Storing JWT token from Google signup');
        setToken(data.token);
      }
      
      return data;
    } catch (error) {
      console.error('❌ Google signup request failed:', error);
      throw error;
    }
  },

  // Google OAuth Login (existing users only)
  googleLogin: async (idToken: string) => {
    console.log('🔄 Google login API called');
    console.log('🔑 ID token preview:', idToken.substring(0, 50) + '...');
    
    try {
      const requestBody = { idToken };
      console.log('📤 Request body:', requestBody);
      console.log('🌐 API endpoint:', API_ENDPOINTS.GOOGLE_LOGIN);
      
      const response = await fetch(API_ENDPOINTS.GOOGLE_LOGIN, {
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
      
      if (data.token) {
        console.log('🔑 Storing JWT token from Google login');
        setToken(data.token);
      }
      
      return data;
    } catch (error) {
      console.error('❌ Google login request failed:', error);
      throw error;
    }
  },

  // Send OTP (public endpoint - no authentication required)
  sendOTP: async (phone: string) => {
    // Note: Cannot use x-bypass-rate-limit header due to CORS restrictions in webapp
    // Mobile app can use this header since it doesn't have CORS restrictions
    
    console.log('📱 Sending OTP request for phone:', phone);
    const response = await publicApiRequest(API_ENDPOINTS.SEND_OTP, {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
    
    console.log('📱 OTP response received:', response);
    return response;
  },

  // Verify OTP (public endpoint - no authentication required)
  verifyOTP: async (phone: string, code: string, fullName?: string, userType: string = 'creator') => {
    console.log('📱 Verifying OTP with params:', {
      phone,
      code: code ? `${code.substring(0, 2)}****` : 'undefined',
      codeLength: code?.length,
      fullName,
      userType
    });
    
    const response = await publicApiRequest(API_ENDPOINTS.VERIFY_OTP, {
      method: 'POST',
      body: JSON.stringify({ phone, code, fullName, userType }),
    });
    
    if (response.token) {
      console.log('🔑 Storing token in localStorage:', response.token.substring(0, 20) + '...');
      setToken(response.token);
      
      // Verify token was stored
      const storedToken = localStorage.getItem('token');
      console.log('🔍 Token stored successfully:', storedToken ? 'Yes' : 'No');
      if (storedToken) {
        console.log('🔍 Stored token preview:', storedToken.substring(0, 20) + '...');
      }
    } else {
      console.warn('⚠️ No token received in OTP verification response');
    }
    
    return response;
  },

  // Update phone for existing user
  updatePhone: async (phone: string, code: string) => {
    console.log('🔄 Webapp updatePhone API called:', { phone });
    
    const response = await apiRequest(API_ENDPOINTS.UPDATE_PHONE, {
      method: 'POST',
      body: JSON.stringify({ phone, code }),
    });
    
    return response;
  },

  // Check if user exists (public endpoint - no authentication required)
  checkUserExists: async (phone: string) => {
    return await publicApiRequest(API_ENDPOINTS.CHECK_USER_EXISTS, {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  },

  logout: async () => {
    try {
      await apiRequest(API_ENDPOINTS.LOGOUT, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearToken();
    }
  },

  getProfile: async () => {
    return await apiRequest(API_ENDPOINTS.USER_PROFILE);
  },

  getUserProfile: async () => {
    return await apiRequest(API_ENDPOINTS.USER_PROFILE);
  },

  // Create missing profiles for existing users
  createMissingProfiles: async () => {
    console.log('🔄 createMissingProfiles called');
    
    // Check if token is available
    const token = localStorage.getItem('token');
    console.log('🔍 Token available for createMissingProfiles:', token ? 'Yes' : 'No');
    if (token) {
      console.log('🔍 Token preview:', token.substring(0, 20) + '...');
    }
    
    return await apiRequest(API_ENDPOINTS.CREATE_MISSING_PROFILES, {
      method: 'POST',
    });
  },

  // Send email verification code
  sendEmailVerificationCode: async (email: string) => {
    console.log('📧 Sending email verification code to:', email);
    
    const response = await apiRequest(API_ENDPOINTS.SEND_EMAIL_CODE, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    
    console.log('📧 Email verification code response:', response);
    return response;
  },

  // Verify email code
  verifyEmailCode: async (email: string, code: string) => {
    console.log('📧 Verifying email code for:', email);
    
    const response = await apiRequest(API_ENDPOINTS.VERIFY_EMAIL_CODE, {
      method: 'POST',
      body: JSON.stringify({ email, code }),
    });
    
    console.log('📧 Email verification response:', response);
    return response;
  },
};

// Profile API
export const profileAPI = {
  // Get full profile
  getProfile: async () => {
    return await apiRequest(API_ENDPOINTS.GET_PROFILE, {
      method: 'GET',
    });
  },

  // Get creator profile
  getCreatorProfile: async () => {
    try {
      const raw = await apiRequest(API_ENDPOINTS.GET_CREATOR_PROFILE, {
        method: 'GET',
      });
      // Normalize backend shape { success, profile } -> { success, data }
      const response = (raw && typeof raw === 'object' && 'profile' in (raw as any))
        ? { success: (raw as any).success, data: (raw as any).profile }
        : (raw as any);

      // Safely parse JSON fields if they exist
      if (response.success && response.data) {
        response.data.languages = safeJsonParse(response.data.languages, []);
        response.data.content_categories = safeJsonParse(response.data.content_categories, []);
        response.data.social_media_accounts = safeJsonParse(response.data.social_media_accounts, []);
        response.data.portfolio_items = safeJsonParse(response.data.portfolio_items, []);
      }

      return response;
    } catch (err) {
      // Fallback: try general profile endpoint which returns { success, user, profile }
      try {
        const fallbackRaw = await apiRequest(API_ENDPOINTS.GET_PROFILE, {
          method: 'GET',
        });
        const normalized = (fallbackRaw && typeof fallbackRaw === 'object' && 'profile' in (fallbackRaw as any))
          ? { success: (fallbackRaw as any).success, data: (fallbackRaw as any).profile }
          : { success: false, data: null } as any;

        if (normalized.success && normalized.data) {
          // Parse JSON fields
          normalized.data.languages = safeJsonParse(normalized.data.languages, []);
          normalized.data.content_categories = safeJsonParse(normalized.data.content_categories, []);
          normalized.data.social_media_accounts = safeJsonParse(normalized.data.social_media_accounts, []);
          normalized.data.portfolio_items = safeJsonParse(normalized.data.portfolio_items, []);
          return normalized;
        }

        // As a last resort, return a consistent failure response
        return { success: false, error: 'Failed to fetch creator profile' } as const;
      } catch (fallbackErr) {
        return { success: false, error: 'Failed to fetch creator profile' } as const;
      }
    }
  },

  // Get brand profile
  getBrandProfile: async () => {
    const raw = await apiRequest(`${API_ENDPOINTS.GET_BRAND_PROFILE}?_t=${Date.now()}`, {
      method: 'GET',
    });
    // Normalize backend shape { success, profile } -> { success, data }
    const response = (raw && typeof raw === 'object' && 'profile' in (raw as any))
      ? { success: (raw as any).success, data: (raw as any).profile }
      : (raw as any);
    
    // Safely parse JSON fields if they exist
    if (response.success && response.data) {
      response.data.industries = safeJsonParse(response.data.industries, []);
      response.data.languages = safeJsonParse(response.data.languages, []);
      response.data.campaigns = safeJsonParse(response.data.campaigns, []);
      response.data.collaborations = safeJsonParse(response.data.collaborations, []);
      response.data.portfolio_items = safeJsonParse(response.data.portfolio_items, []);
    }
    
    return response;
  },

  // Get all creators for brand home screen
  getCreators: async () => {
    const response = await apiRequest(API_ENDPOINTS.GET_CREATORS, {
      method: 'GET',
    });
    
    // Safely parse JSON fields if they exist
    if (response.success && response.data) {
      Object.keys(response.data).forEach(platform => {
        if (response.data[platform] && Array.isArray(response.data[platform])) {
          response.data[platform].forEach((creator: {
          id: string;
          name: string;
          profile_image?: string;
          rating?: number;
          followers?: string;
          engagement_rate?: number;
          categories?: string[];
          city?: string;
          state?: string;
          age?: number;
          date_of_birth?: string;
          languages?: unknown;
          content_categories?: unknown;
          social_media_accounts?: unknown;
          portfolio_items?: unknown;
          user?: {
            age?: number;
            date_of_birth?: string;
          };
        }) => {
            creator.languages = safeJsonParse(creator.languages, []);
            creator.content_categories = safeJsonParse(creator.content_categories, []);
            creator.social_media_accounts = safeJsonParse(creator.social_media_accounts, []);
            creator.portfolio_items = safeJsonParse(creator.portfolio_items, []);
          });
        }
      });
    }
    
    return response;
  },

  // Get all creators for public pages (no authentication required)
  getPublicCreators: async () => {
    try {
      const response = await fetch(API_ENDPOINTS.GET_CREATORS, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      let data;
      const contentType = response.headers.get('content-type');
      const responseText = await response.text();
      
      if (contentType && contentType.includes('application/json')) {
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error('[apiService] JSON parse error:', parseError);
          throw new Error(`Invalid JSON response: ${responseText.substring(0, 100)}`);
        }
      } else {
        throw new Error(`Non-JSON response: ${responseText.substring(0, 100)}`);
      }

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      // Safely parse JSON fields if they exist
      if (data.success && data.data) {
        Object.keys(data.data).forEach(platform => {
          if (data.data[platform] && Array.isArray(data.data[platform])) {
            data.data[platform].forEach((creator: {
              id: string;
              name: string;
              profile_image?: string;
              rating?: number;
              followers?: string;
              engagement_rate?: number;
              categories?: string[];
              city?: string;
              state?: string;
              age?: number;
              date_of_birth?: string;
              languages?: unknown;
              content_categories?: unknown;
              social_media_accounts?: unknown;
              portfolio_items?: unknown;
              user?: {
                age?: number;
                date_of_birth?: string;
              };
            }) => {
              creator.languages = safeJsonParse(creator.languages, []);
              creator.content_categories = safeJsonParse(creator.content_categories, []);
              creator.social_media_accounts = safeJsonParse(creator.social_media_accounts, []);
              creator.portfolio_items = safeJsonParse(creator.portfolio_items, []);
            });
          }
        });
      }
      
      return data;
    } catch (error) {
      console.error('[apiService] Public creators request failed:', error);
      throw error;
    }
  },

  // Get creator profile by ID
  getCreatorProfileById: async (creatorId: string, platform?: string) => {
    const endpoint = platform 
      ? `${API_ENDPOINTS.GET_CREATOR_PROFILE_BY_ID}/${platform}/${creatorId}`
      : `${API_ENDPOINTS.GET_CREATOR_PROFILE_BY_ID}/${creatorId}`;
    
    const response = await apiRequest(endpoint, {
      method: 'GET',
    });
    
    // Safely parse JSON fields if they exist
    if (response.success && response.data) {
      response.data.languages = safeJsonParse(response.data.languages, []);
      response.data.content_categories = safeJsonParse(response.data.content_categories, []);
      response.data.social_media_accounts = safeJsonParse(response.data.social_media_accounts, []);
      response.data.portfolio_items = safeJsonParse(response.data.portfolio_items, []);
    }
    
    return response;
  },

  // Get creator profile by ID for public pages (no authentication required)
  getPublicCreatorProfileById: async (creatorId: string) => {
    try {
      // Backend expects a platform segment: /api/profile/creators/:platform/:creatorId
      const platformsToTry = ['instagram', 'youtube', 'facebook', 'twitter', 'tiktok'];

      for (const platform of platformsToTry) {
        try {
          const endpoint = `${API_ENDPOINTS.GET_CREATOR_PROFILE_BY_ID}/${platform}/${creatorId}`;
          const response = await fetch(endpoint, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });

          const responseText = await response.text();
          const contentType = response.headers.get('content-type');
          let data: any;
          if (contentType && contentType.includes('application/json')) {
            try {
              data = JSON.parse(responseText);
            } catch (parseError) {
              console.error('[apiService] JSON parse error:', parseError);
              continue; // Try next platform
            }
          } else {
            continue; // Try next platform
          }

          if (!response.ok) {
            // Try next platform on 4xx/5xx
            continue;
          }

          // Normalize and safely parse JSON fields if they exist
          if (data.success && data.data) {
            data.data.languages = safeJsonParse(data.data.languages, []);
            data.data.content_categories = safeJsonParse(data.data.content_categories, []);
            data.data.social_media_accounts = safeJsonParse(data.data.social_media_accounts, []);
            data.data.portfolio_items = safeJsonParse(data.data.portfolio_items, []);
          }

          return data;
        } catch (innerErr) {
          // Ignore and try next platform
          continue;
        }
      }

      // If none succeeded, return a consistent failure response
      return { success: false, message: 'Creator not found on any platform' } as const;
    } catch (error) {
      console.error('[apiService] Public creator profile request failed:', error);
      return { success: false, message: 'Failed to fetch creator profile' } as const;
    }
  },

  // Update profile
  updateProfile: async (profileData: {
    fullName?: string;
    gender?: string;
    state?: string;
    city?: string;
    pincode?: string;
    languages?: string[];
    email?: string;
    phone?: string;
    bio?: string;
    content_categories?: string[];
    coverImage?: string;
    profilePicture?: string;
  }) => {
    // Transform profilePicture to profile_image_url for backend compatibility
    const transformedData = {
      ...profileData,
      profile_image_url: profileData.profilePicture,
    };
    
    // Remove profilePicture as it's not expected by backend
    delete transformedData.profilePicture;
    
    return await apiRequest(API_ENDPOINTS.UPDATE_BASIC_INFO, {
      method: 'POST',
      body: JSON.stringify(transformedData),
    });
  },

  // Cart Management
  addToCart: async (packageId: string, creatorId: string, quantity: number = 1) => {
    return await apiRequest(API_ENDPOINTS.ADD_TO_CART, {
      method: 'POST',
      body: JSON.stringify({
        package_id: packageId,
        creator_id: creatorId,
        quantity: quantity
      }),
    });
  },

  getCart: async () => {
    return await apiRequest(API_ENDPOINTS.GET_CART);
  },

  removeFromCart: async (cartItemId: string) => {
    return await apiRequest(API_ENDPOINTS.REMOVE_FROM_CART, {
      method: 'DELETE',
      body: JSON.stringify({ cart_item_id: cartItemId }),
    });
  },

  updateCartItemQuantity: async (cartItemId: string, quantity: number) => {
    return await apiRequest(API_ENDPOINTS.UPDATE_CART_ITEM, {
      method: 'PUT',
      body: JSON.stringify({
        cart_item_id: cartItemId,
        quantity: quantity
      }),
    });
  },

  // Get packages
  getPackages: async () => {
    return await apiRequest(API_ENDPOINTS.GET_PACKAGES, {
      method: 'GET',
    });
  },

  // Create package
  createPackage: async (data: {
    platform: string;
    contentType: string;
    quantity: number;
    revisions: number;
    duration1: string;
    duration2: string;
    price: number;
    description?: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.CREATE_PACKAGE, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Update package
  updatePackage: async (packageId: string, data: {
    platform?: string;
    content_type?: string; // Changed from contentType to match backend
    quantity?: string;
    revisions?: string;
    duration1?: string;
    duration2?: string;
    price?: string;
    description?: string;
  }) => {
    // Include the package ID in the request body as expected by the backend
    const requestData = {
      id: packageId,
      ...data
    };
    
    return await apiRequest(API_ENDPOINTS.UPDATE_PACKAGE, {
      method: 'PUT',
      body: JSON.stringify(requestData),
    });
  },

  // Delete package
  deletePackage: async (packageId: string) => {
    return await apiRequest(`${API_ENDPOINTS.DELETE_PACKAGE}/${packageId}`, {
      method: 'DELETE',
    });
  },

  // Create portfolio item
  createPortfolio: async (data: {
    mediaUrl: string;
    mediaType: string;
    fileName: string;
    fileSize: number;
    mimeType?: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.CREATE_PORTFOLIO, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Create campaign
  createCampaign: async (data: {
    title: string;
    description: string;
    budget: string;
    duration: string;
    requirements: string;
    targetAudience: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.CREATE_CAMPAIGN, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Submit KYC
  submitKYC: async (data: {
    documentType: string;
    frontImageUrl?: string;
    backImageUrl?: string;
    aadhaarData?: {
    aadhaarNumber: string;
    aadhaarImage?: string;
  };
    verificationMethod?: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.SUBMIT_KYC, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Update basic info
  updateBasicInfo: async (data: {
    gender?: string;
    city?: string;
    business_type?: string;
    role?: string;
    website_url?: string;
    phone?: string;
    email?: string;
    about?: string;
    dob?: string;
    state?: string;
    pincode?: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.UPDATE_BASIC_INFO, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Update preferences
  updatePreferences: async (data: {
    content_categories?: string[];
    languages?: string[];
    categories?: string[];        // Backend expects 'categories' for brands
    industries?: string[];        // Keep for backward compatibility
    about?: string;               // Backend requires 'about' for brands
    target_audience?: string[];
    collaboration_types?: string[];
    budget_range?: string;
    campaign_duration?: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.UPDATE_PREFERENCES, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Get industries
  getIndustries: async () => {
    return await apiRequest(API_ENDPOINTS.GET_INDUSTRIES, {
      method: 'GET',
    });
  },

  // Portfolio Management
  updatePortfolioItem: async (portfolioId: string, data: {
    title?: string;
    description?: string;
    platform?: string;
    tags?: string[];
    is_featured?: boolean;
  }) => {
    // Use the same API_BASE_URL pattern as s3Service for consistency
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE || process.env.NEXT_PUBLIC_API_URL || '/api';
    return await apiRequest(`${API_BASE_URL}/s3/portfolio/${portfolioId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deletePortfolioItem: async (portfolioId: string) => {
    // Use the same API_BASE_URL pattern as s3Service for consistency
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE || process.env.NEXT_PUBLIC_API_URL || '/api';
    return await apiRequest(`${API_BASE_URL}/s3/portfolio/${portfolioId}`, {
      method: 'DELETE',
    });
  },
};

// Orders API calls
export const ordersAPI = {
  // Get all orders
  getOrders: async () => {
    return await apiRequest(API_ENDPOINTS.GET_ORDERS, {
      method: 'GET',
    });
  },

  // Get specific order details
  getOrderDetails: async (orderId: string) => {
    return await apiRequest(`${API_ENDPOINTS.GET_ORDER_DETAILS}/${orderId}`, {
      method: 'GET',
    });
  },

  // Checkout orders from cart
  checkoutOrders: async (cartItems: any[]) => {
    return await apiRequest(API_ENDPOINTS.CHECKOUT_ORDERS, {
      method: 'POST',
      body: JSON.stringify({ cartItems }),
    });
  },

  // Submit deliverables for an order (creators only)
  submitDeliverables: async (orderId: string, deliverables: Array<{
    filename: string;
    type: string;
    size: number;
    url: string;
  }>) => {
    return await apiRequest(`${API_ENDPOINTS.GET_ORDERS}/${orderId}/deliverables`, {
      method: 'POST',
      body: JSON.stringify({ deliverables }),
    });
  },

  // Accept order (creators only)
  acceptOrder: async (orderId: string) => {
    if (!orderId || orderId === 'undefined' || orderId === 'null') {
      throw new Error('Invalid order ID provided');
    }

    try {
      const response = await apiRequest(`${API_ENDPOINTS.GET_ORDERS}/${orderId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'accepted' }),
      });

      if (!response.success) {
        throw new Error(response.message || 'Failed to accept order');
      }

      return response;
    } catch (error) {
      console.error('[apiService] Error accepting order:', error);
      throw new Error(error && typeof error === 'object' && 'message' in error ? String(error.message) : 'Failed to accept order. Please try again.');
    }
  },

  // Reject order (creators only)
  rejectOrder: async (orderId: string, rejectionMessage?: string) => {
    return await apiRequest(`${API_ENDPOINTS.GET_ORDERS}/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ 
        status: 'rejected',
        notes: rejectionMessage 
      }),
    });
  },

  // Get chat information for an order
  getOrderChat: async (orderId: string) => {
    return await apiRequest(`${API_ENDPOINTS.GET_ORDERS}/${orderId}/chat`, {
      method: 'GET',
    });
  },

  // Enable chat for an existing order
  enableOrderChat: async (orderId: string) => {
    return await apiRequest(`${API_ENDPOINTS.GET_ORDERS}/${orderId}/enable-chat`, {
      method: 'POST',
    });
  },

  // Get brand orders
  getBrandOrders: async () => {
    return await apiRequest(API_ENDPOINTS.GET_BRAND_ORDERS);
  },

  // Get creator orders
  getCreatorOrders: async () => {
    return await apiRequest(API_ENDPOINTS.GET_CREATOR_ORDERS);
  },
};

// Ticket API calls
export const ticketAPI = {
  // Get messages for a specific ticket
  getTicketMessages: async (ticketId: string, loadOlderMessages: boolean = false) => {
    const queryParams = loadOlderMessages ? '?loadOlderMessages=true' : '';
    return await apiRequest(`${API_ENDPOINTS.GET_TICKET_MESSAGES}/${ticketId}/messages${queryParams}`, {
      method: 'GET',
    });
  },

  // Send message to a ticket
  sendTicketMessage: async (ticketId: string, messageData: {
    message: string;
    sender_role?: 'brand' | 'creator' | 'agent' | 'system';
    channel_type?: 'brand_agent' | 'creator_agent';
    message_type?: 'text' | 'file' | 'system';
  }) => {
    return await apiRequest(`${API_ENDPOINTS.SEND_TICKET_MESSAGE}/${ticketId}/messages`, {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  },

  // Get ticket by order ID
  getTicketByOrderId: async (orderId: string) => {
    return await apiRequest(`${API_ENDPOINTS.GET_TICKET_BY_ORDER}/${orderId}`, {
      method: 'GET',
    });
  },

  // Update ticket status
  updateTicketStatus: async (ticketId: string, status: string) => {
    return await apiRequest(`${API_ENDPOINTS.UPDATE_TICKET_STATUS}/${ticketId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  // Update agent status (online/offline)
  updateAgentStatus: async (status: 'available' | 'busy' | 'offline' | 'away', isOnline?: boolean) => {
    const body: { status: string; isOnline?: boolean } = { status };
    if (isOnline !== undefined) {
      body.isOnline = isOnline;
    }
    
    return await apiRequest(`${API_ENDPOINTS.UPDATE_AGENT_STATUS}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  },

  // Get agent status for a specific ticket
  getAgentStatus: async (ticketId: string) => {
    return await apiRequest(`${API_ENDPOINTS.GET_AGENT_STATUS}/${ticketId}/agent-status`, {
      method: 'GET',
    });
  },
};

// Package API
export const packageAPI = {
  getPackages: async () => {
    return await apiRequest(API_ENDPOINTS.GET_PACKAGES);
  },

  createPackage: async (packageData: {
    platform: string;
    contentType: string;
    quantity: string;
    revisions: string;
    duration1: string;
    duration2: string;
    deliveryTime: string;
    price: string;
    description?: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.CREATE_PACKAGE, {
      method: 'POST',
      body: JSON.stringify(packageData),
    });
  },

  updatePackage: async (id: string, packageData: {
    platform?: string;
    contentType?: string;
    quantity?: string;
    revisions?: string;
    duration1?: string;
    duration2?: string;
    price?: string;
    description?: string;
  }) => {
    return await apiRequest(`${API_ENDPOINTS.UPDATE_PACKAGE}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(packageData),
    });
  },

  deletePackage: async (id: string) => {
    return await apiRequest(`${API_ENDPOINTS.DELETE_PACKAGE}/${id}`, {
      method: 'DELETE',
    });
  },
};

// Order API
export const orderAPI = {
  getOrders: async () => {
    return await apiRequest(API_ENDPOINTS.GET_ORDERS);
  },

  createOrder: async (orderData: {
    creatorId: string;
    packageId: string;
    quantity: number;
    totalAmount: number;
    requirements?: string;
  }) => {
    return await apiRequest(API_ENDPOINTS.CREATE_ORDER, {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  getOrderDetails: async (id: string) => {
    return await apiRequest(`${API_ENDPOINTS.GET_ORDER_DETAILS}/${id}`);
  },

  checkoutOrders: async (orderIds: string[]) => {
    return await apiRequest(API_ENDPOINTS.CHECKOUT_ORDERS, {
      method: 'POST',
      body: JSON.stringify({ orderIds }),
    });
  },
};

const apiService = {
  authAPI,
  profileAPI,
  packageAPI,
  orderAPI,
};

// Connections API
export const connectionsAPI = {
  // Get all connections status
  getConnections: async (userId: string) => {
    try {
      const response = await fetch(`${API_ENDPOINTS.GET_CONNECTIONS}?userId=${encodeURIComponent(userId)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching connections:', error);
      throw error;
    }
  },

  // Get Facebook connection status
  getFacebookConnection: async (userId: string) => {
    try {
      const response = await fetch(`${API_ENDPOINTS.FACEBOOK_SUMMARY}?userId=${encodeURIComponent(userId)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          return { success: false, connected: false };
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching Facebook connection:', error);
      return { success: false, connected: false };
    }
  },

  // Get Instagram connection status
  getInstagramConnection: async (userId: string) => {
    try {
      const response = await fetch(`${API_ENDPOINTS.INSTAGRAM_SUMMARY}?userId=${encodeURIComponent(userId)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          return { success: false, connected: false };
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching Instagram connection:', error);
      return { success: false, connected: false };
    }
  },

  // Disconnect Facebook
  disconnectFacebook: async (userId: string) => {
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
      return data;
    } catch (error) {
      console.error('Error disconnecting Facebook:', error);
      throw error;
    }
  },

  // Delete Meta data
  deleteMetaData: async (userId: string) => {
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
      return data;
    } catch (error) {
      console.error('Error deleting Meta data:', error);
      throw error;
    }
  },

  // Get Facebook login URL
  getFacebookLoginUrl: async (userId: string, returnTo?: string) => {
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
      return data;
    } catch (error) {
      console.error('Error getting Facebook login URL:', error);
      throw error;
    }
  },

  // Get Instagram login URL
  getInstagramLoginUrl: async (userId: string, returnTo?: string) => {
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
      return data;
    } catch (error) {
      console.error('Error getting Instagram login URL:', error);
      throw error;
    }
  },
};

export default apiService; 