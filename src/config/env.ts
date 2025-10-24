// Environment configuration for webapp
// Clean environment switching between local and staging

// Determine environment - use process.env directly to avoid Next.js conflicts
const isProduction = process.env.NODE_ENV === 'production';
const isDevelopment = process.env.NODE_ENV === 'development';

// API Configuration - Clean environment switching
export const ENV = {
  // API Configuration - Uses NEXT_PUBLIC_API_URL from environment files
  API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE || process.env.NEXT_PUBLIC_API_URL || '/api',
  GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '',
  FACEBOOK_APP_ID: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || '',
  
  // App Configuration
  APP_NAME: 'Influ Mojo',
  APP_VERSION: '1.0.0',
  
  // Environment info - accessed directly from process.env
  NODE_ENV: process.env.NODE_ENV || 'development',
  IS_PRODUCTION: isProduction,
  IS_DEVELOPMENT: isDevelopment,
};

// API endpoints - dynamic based on environment
export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: `${ENV.API_BASE_URL}/auth/login`,
  SIGNUP: `${ENV.API_BASE_URL}/auth/signup`,
  GOOGLE_AUTH: `${ENV.API_BASE_URL}/auth/google`,
  GOOGLE_SIGNUP: `${ENV.API_BASE_URL}/auth/google-signup`,
  GOOGLE_LOGIN: `${ENV.API_BASE_URL}/auth/google-login`,
  FACEBOOK_AUTH: `${ENV.API_BASE_URL}/auth/facebook`,
  SEND_OTP: `${ENV.API_BASE_URL}/auth/send-phone-verification-code`,
  VERIFY_OTP: `${ENV.API_BASE_URL}/auth/verify-phone-code`,
  UPDATE_PHONE: `${ENV.API_BASE_URL}/auth/update-phone`,
  RESEND_OTP: `${ENV.API_BASE_URL}/auth/resend-otp`,
  LOGOUT: `${ENV.API_BASE_URL}/auth/logout`,
  UPDATE_NAME: `${ENV.API_BASE_URL}/auth/update-name`,
  USER_PROFILE: `${ENV.API_BASE_URL}/auth/profile`,
  CHECK_USER_EXISTS: `${ENV.API_BASE_URL}/auth/check-user-exists`,
  CREATE_MISSING_PROFILES: `${ENV.API_BASE_URL}/auth/create-missing-profiles`,
  SEND_EMAIL_CODE: `${ENV.API_BASE_URL}/auth/send-email-code`,
  VERIFY_EMAIL_CODE: `${ENV.API_BASE_URL}/auth/verify-email-code`,

  // Profile endpoints
  GET_PROFILE: `${ENV.API_BASE_URL}/profile`,
  UPDATE_PROFILE: `${ENV.API_BASE_URL}/profile/update`,
  UPLOAD_IMAGE: `${ENV.API_BASE_URL}/profile/upload-image`,
  GET_BRAND_PROFILE: `${ENV.API_BASE_URL}/profile/brand-profile`,
  GET_CREATOR_PROFILE: `${ENV.API_BASE_URL}/profile/creator-profile`,
  GET_INDUSTRIES: `${ENV.API_BASE_URL}/profile/industries`,
  UPDATE_BASIC_INFO: `${ENV.API_BASE_URL}/profile/update-basic-info`,
  UPDATE_PREFERENCES: `${ENV.API_BASE_URL}/profile/update-preferences`,
  UPDATE_COVER_IMAGE: `${ENV.API_BASE_URL}/profile/update-cover-image`,

  // Package endpoints
  GET_PACKAGES: `${ENV.API_BASE_URL}/profile/packages`,
  CREATE_PACKAGE: `${ENV.API_BASE_URL}/profile/create-package`,
  UPDATE_PACKAGE: `${ENV.API_BASE_URL}/profile/update-package`,
  DELETE_PACKAGE: `${ENV.API_BASE_URL}/profile/delete-package`,
  CREATE_PORTFOLIO: `${ENV.API_BASE_URL}/s3/portfolio`,
  CREATE_CAMPAIGN: `${ENV.API_BASE_URL}/profile/create-campaign`,
  SUBMIT_KYC: `${ENV.API_BASE_URL}/profile/submit-kyc`,

  // Order endpoints
  CREATE_ORDER: `${ENV.API_BASE_URL}/orders`,
  GET_ORDERS: `${ENV.API_BASE_URL}/orders`,
  GET_ORDER_DETAILS: `${ENV.API_BASE_URL}/orders`,
  CHECKOUT_ORDERS: `${ENV.API_BASE_URL}/orders/checkout`,
  GET_BRAND_ORDERS: `${ENV.API_BASE_URL}/orders`,
  GET_CREATOR_ORDERS: `${ENV.API_BASE_URL}/orders`,
  UPDATE_ORDER_STATUS: `${ENV.API_BASE_URL}/orders/status`,
  SUBMIT_DELIVERABLES: `${ENV.API_BASE_URL}/orders`,

  // Creator endpoints
  GET_CREATORS: `${ENV.API_BASE_URL}/profile/creators`,
  GET_CREATOR_PROFILE_BY_ID: `${ENV.API_BASE_URL}/profile/creators`,

  // Cart endpoints
  ADD_TO_CART: `${ENV.API_BASE_URL}/cart/add`,
  GET_CART: `${ENV.API_BASE_URL}/cart`,
  REMOVE_FROM_CART: `${ENV.API_BASE_URL}/cart/remove`,
  UPDATE_CART_ITEM: `${ENV.API_BASE_URL}/cart/update`,

  // CRM and Ticket endpoints
  GET_TICKET_MESSAGES: `${ENV.API_BASE_URL}/crm/tickets`,
  SEND_TICKET_MESSAGE: `${ENV.API_BASE_URL}/crm/tickets`,
  GET_TICKET_BY_ORDER: `${ENV.API_BASE_URL}/crm/tickets/order`,
  UPDATE_TICKET_STATUS: `${ENV.API_BASE_URL}/crm/tickets`,
  UPDATE_AGENT_STATUS: `${ENV.API_BASE_URL}/crm/agent/status`,
  GET_AGENT_STATUS: `${ENV.API_BASE_URL}/crm/tickets`,

  // GST endpoints
  GST_VERIFY_GSTIN: `${ENV.API_BASE_URL}/gst/verify-gstin`,
  GST_VERIFY_WITH_BUSINESS_NAME: `${ENV.API_BASE_URL}/gst/verify-gst-with-business-name`,
  GST_ADD_VERIFICATION: `${ENV.API_BASE_URL}/gst/add-gst-verification`,
  GST_GET_VERIFICATIONS: `${ENV.API_BASE_URL}/gst/gst-verifications`,
  GST_DELETE_VERIFICATION: `${ENV.API_BASE_URL}/gst/gst-verifications`,

  // Instagram endpoints
  INSTAGRAM_LOGIN_URL: `${ENV.API_BASE_URL}/ig/login-url`,
  INSTAGRAM_CALLBACK: `${ENV.API_BASE_URL}/ig/callback`,
  INSTAGRAM_SUMMARY: `${ENV.API_BASE_URL}/ig/summary`,
  INSTAGRAM_STATUS: `${ENV.API_BASE_URL}/ig/status`,

  // Facebook endpoints
  FACEBOOK_LOGIN_URL: `${ENV.API_BASE_URL}/fb/login-url`,
  FACEBOOK_CALLBACK: `${ENV.API_BASE_URL}/fb/callback`,
  FACEBOOK_SUMMARY: `${ENV.API_BASE_URL}/fb/summary`,
  FACEBOOK_DISCONNECT: `${ENV.API_BASE_URL}/fb/disconnect`,

  // YouTube endpoints
  YOUTUBE_EXCHANGE: `${ENV.API_BASE_URL}/integrations/youtube/exchange`,
  YOUTUBE_METRICS: `${ENV.API_BASE_URL}/integrations/youtube/metrics`,
  YOUTUBE_ACCOUNT: `${ENV.API_BASE_URL}/integrations/youtube/account`,
  YOUTUBE_DISCONNECT: `${ENV.API_BASE_URL}/integrations/youtube/disconnect`,

  // Connections endpoints
  GET_CONNECTIONS: `${ENV.API_BASE_URL}/connections`,
  DELETE_META_DATA: `${ENV.API_BASE_URL}/connections/delete-meta-data`,
  
  // Account disconnect endpoints
  DISCONNECT_INSTAGRAM: `${ENV.API_BASE_URL}/account/disconnect/instagram`,
  DISCONNECT_FACEBOOK: `${ENV.API_BASE_URL}/account/disconnect/facebook`,
};

// Debug environment variables (only in development)
// Commented out to hide debug info from UI
/*
if (typeof window !== 'undefined' && isDevelopment) {
  console.log('=== Environment Variables Debug ===');
  console.log('NODE_ENV:', process.env.NODE_ENV);
  console.log('NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL);
  console.log('ENV.API_BASE_URL:', ENV.API_BASE_URL);
  console.log('ENV.IS_PRODUCTION:', ENV.IS_PRODUCTION);
  console.log('ENV.IS_DEVELOPMENT:', ENV.IS_DEVELOPMENT);
  console.log('API_ENDPOINTS.GOOGLE_AUTH:', API_ENDPOINTS.GOOGLE_AUTH);
  console.log('API_ENDPOINTS.SEND_OTP:', API_ENDPOINTS.SEND_OTP);
  
  // Validate that we're using the correct URL for the environment
  if (isProduction && !ENV.API_BASE_URL.startsWith('/api')) {
    console.error('❌ WARNING: Production mode but API_BASE_URL is not using /api prefix!');
    console.error('Current URL:', ENV.API_BASE_URL);
    console.error('Expected URL: /api (relative path for ALB routing)');
  } else if (isDevelopment && !ENV.API_BASE_URL.includes('localhost:5000/api') && !ENV.API_BASE_URL.includes('/api')) {
    console.error('❌ WARNING: Development mode but API_BASE_URL is not using localhost:5000/api or /api!');
    console.error('Current URL:', ENV.API_BASE_URL);
    console.error('Expected URL: http://localhost:5000/api (local) or /api (staging)');
  } else {
    console.log('✅ API_BASE_URL is correctly configured for', isProduction ? 'production (relative path)' : 'development');
  }
}
*/
