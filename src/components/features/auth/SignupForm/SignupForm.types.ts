export interface SignupFormProps {
  onSignupSuccess: (data: SignupData) => void;
  onGoogleSignup?: () => void;
  onLoginClick?: () => void;
  isLoading?: boolean;
  className?: string;
}

export interface SignupData {
  fullName: string;
  mobileNumber: string;
  countryCode: string;
  acceptedTerms: boolean;
}

