export interface OtpVerificationCardProps {
  userName: string;
  phoneNumber: string;
  email?: string;
  onVerifySuccess: (otp: string) => void;
  onResendOtp: () => void;
  onEditInfo?: () => void;
  isLoading?: boolean;
  className?: string;
}

