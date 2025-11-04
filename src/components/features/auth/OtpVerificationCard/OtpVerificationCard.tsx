'use client';

import React, { useRef, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { OtpVerificationCardProps } from './OtpVerificationCard.types';

export const OtpVerificationCard = ({
  userName,
  phoneNumber,
  email,
  onVerifySuccess,
  onResendOtp,
  onEditInfo,
  isLoading = false,
  className,
}: OtpVerificationCardProps) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [resendTimer, setResendTimer] = useState(33);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[i] = d;
    setOtp(next);
    if (d && i < 3) inputs.current[i + 1]?.focus();
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) inputs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) inputs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < 3) inputs.current[i + 1]?.focus();
  };

  const onPaste: React.ClipboardEventHandler<HTMLInputElement> = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!text) return;
    const next = text.split('');
    while (next.length < 4) next.push('');
    setOtp(next);
    inputs.current[Math.min(text.length, 3)]?.focus();
    e.preventDefault();
  };

  const handleVerify = () => {
    const otpCode = otp.join('');
    if (otpCode.length === 4) {
      onVerifySuccess(otpCode);
    }
  };

  const handleResend = () => {
    if (resendTimer === 0) {
      onResendOtp();
      setResendTimer(33);
      setOtp(['', '', '', '']);
    }
  };

  return (
    <div
      className={cn('relative w-full', className)}
      style={{
        maxWidth: '260px', // Reduced from 280px
        minHeight: 'auto', // Auto height - fits content
        maxHeight: '80vh', // Max 80% of viewport
        borderRadius: '16px',
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(50px)',
        WebkitBackdropFilter: 'blur(50px)',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        padding: 'clamp(16px, 2.60vh, 20px) clamp(12px, 1.67vw, 24px)', // Adjusted padding
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Title */}
      <h2
        className="font-poppins text-white text-center"
        style={{
          fontSize: 'clamp(16px, 2.73vh, 21px)', // Reduced from 24px
          fontWeight: 700,
          lineHeight: '120%',
          letterSpacing: '0%',
          marginBottom: 'clamp(12px, 2.08vh, 16px)', // Reduced gap
        }}
      >
        Verify Your Email ID & Phone Number
      </h2>

      {/* Instructions */}
      <p
        className="font-poppins text-white text-center"
        style={{
          fontSize: 'clamp(11px, 1.69vh, 13px)', // Reduced from 15px
          fontWeight: 400,
          lineHeight: '120%',
          letterSpacing: '0%',
          marginBottom: 'clamp(10px, 1.69vh, 13px)', // Reduced gap
        }}
      >
        We've sent a verification code to:
      </p>

      {/* User Info Display */}
      <div
        className="flex items-center justify-center"
        style={{
          gap: 'clamp(5px, 0.69vw, 10px)', // Reduced gap
          marginBottom: 'clamp(3px, 0.52vh, 4px)', // Reduced gap
        }}
      >
        <span
          className="font-poppins text-white"
          style={{
            fontSize: 'clamp(12px, 1.82vh, 14px)', // Reduced from 16px
            fontWeight: 400, // Reduced from 500
            lineHeight: '120%',
          }}
        >
          {userName}
        </span>
        {onEditInfo && (
          <button
            onClick={onEditInfo}
            className="flex items-center justify-center hover:opacity-80 transition-opacity"
            style={{
              width: 'clamp(18px, 2.34vh, 18px)', // Reduced from 20px
              height: 'clamp(18px, 2.34vh, 18px)', // Reduced from 20px
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '4px',
              padding: '2px',
            }}
          >
            <img
              src="/assets/icons/Vector.png"
              alt="Edit"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          </button>
        )}
      </div>

      {/* Phone Number */}
      <p
        className="font-poppins text-white text-center"
        style={{
          fontSize: 'clamp(12px, 1.82vh, 14px)', // Reduced from 16px
          fontWeight: 400, // Reduced from 500
          lineHeight: '120%',
          marginBottom: 'clamp(14px, 2.86vh, 22px)', // Reduced gap
        }}
      >
        {phoneNumber}
      </p>

      {/* Enter OTP Label */}
      <p
        className="font-poppins text-white"
        style={{
          fontSize: 'clamp(11px, 1.69vh, 13px)', // Reduced from 15px
          fontWeight: 400, // Reduced from 500
          lineHeight: '100%',
          marginBottom: 'clamp(8px, 1.30vh, 10px)', // Reduced gap
        }}
      >
        Enter OTP
      </p>

      {/* OTP Input Boxes */}
      <div
        className="flex justify-between"
        style={{
          gap: 'clamp(4px, 0.55vw, 8px)', // Adjusted gap
          marginBottom: 'clamp(10px, 1.69vh, 13px)', // Reduced gap
        }}
      >
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputs.current[index] = el;
            }}
            value={digit}
            onChange={(e) => setDigit(index, e.target.value)}
            onKeyDown={(e) => onKeyDown(index, e)}
            onPaste={onPaste}
            inputMode="numeric"
            aria-label={`OTP digit ${index + 1}`}
            className="text-center text-white outline-none focus:ring-2 focus:ring-white/50 transition-all"
            style={{
              width: 'clamp(32px, 4.44vw, 60px)', // Better aspect ratio
              height: 'clamp(32px, 4.82vh, 37px)', // Reduced height (more square)
              borderRadius: '6px', // Slightly reduced
              border: '1px solid rgba(255, 255, 255, 0.5)',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              fontSize: 'clamp(14px, 2.21vh, 17px)', // Adjusted font size
              fontWeight: 700,
              fontFamily: 'Poppins, sans-serif',
            }}
          />
        ))}
      </div>

      {/* Send Again Link */}
      <div className="flex items-center justify-center">
        <button
          onClick={handleResend}
          disabled={resendTimer > 0}
          className={cn(
            'font-poppins text-white underline underline-offset-2 transition-opacity',
            resendTimer > 0 ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-80 cursor-pointer'
          )}
          style={{
            fontSize: 'clamp(10px, 1.56vh, 12px)', // Reduced from 13px
            fontWeight: 400,
            lineHeight: '100%',
            marginBottom: 'clamp(12px, 2.08vh, 16px)', // Reduced gap
          }}
        >
          Send Again
        </button>
      </div>

      {/* Verify OTP Button */}
      <button
        onClick={handleVerify}
        disabled={isLoading || otp.join('').length !== 4}
        className="w-full rounded-full font-poppins text-white flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          height: 'clamp(38px, 5.47vh, 42px)', // Reduced from 51px
          background: '#F37135',
          fontSize: 'clamp(13px, 1.95vh, 15px)', // Reduced from 16px
          fontWeight: 700,
          lineHeight: '100%',
          marginBottom: 'clamp(10px, 1.69vh, 13px)', // Reduced gap
        }}
      >
        {isLoading ? 'Verifying...' : 'Verify OTP'}
      </button>

      {/* Resend Timer */}
      <div className="text-center">
        <p
          className="font-poppins text-white"
          style={{
            fontSize: 'clamp(10px, 1.56vh, 12px)', // Reduced from 13px
            fontWeight: 400,
            lineHeight: '120%',
          }}
        >
          Didn't receive the code?{' '}
          <span className="font-semibold">
            {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend now'}
          </span>
        </p>
      </div>
    </div>
  );
};

