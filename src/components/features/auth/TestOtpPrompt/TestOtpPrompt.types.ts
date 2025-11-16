'use client';

export interface TestOtpPromptProps {
  isOpen: boolean;
  otp?: string;
  phoneNumber?: string;
  onClose?: () => void;
  autoHideMs?: number;
  className?: string;
}

