'use client';

import { OtpVerificationCardProps } from '../OtpVerificationCard';

export interface OtpVerificationModalProps
  extends Omit<OtpVerificationCardProps, 'className'> {
  isOpen: boolean;
  onClose?: () => void;
  className?: string;
  cardClassName?: string;
}

