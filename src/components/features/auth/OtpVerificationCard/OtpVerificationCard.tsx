'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  const [isHuman, setIsHuman] = useState(false);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const setDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < inputs.current.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      inputs.current[index - 1]?.focus();
    }
    if (event.key === 'ArrowRight' && index < inputs.current.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handlePaste: React.ClipboardEventHandler<HTMLInputElement> = (event) => {
    const text = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, otp.length);
    if (!text) {
      return;
    }
    const next = text.split('');
    while (next.length < otp.length) {
      next.push('');
    }
    setOtp(next);
    inputs.current[Math.min(text.length, otp.length - 1)]?.focus();
    event.preventDefault();
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length === otp.length && isHuman) {
      onVerifySuccess(code);
    }
  };

  const handleResend = () => {
    if (resendTimer === 0) {
      onResendOtp();
      setResendTimer(33);
      setOtp(['', '', '', '']);
    }
  };

  const canVerify = otp.every((digit) => digit.length === 1) && isHuman && !isLoading;

  return (
    <div
      className={cn('relative w-full text-white', className)}
      style={{
        width: 'clamp(280px, 85vw, 364px)', // Responsive width from mobile to desktop
        maxWidth: '364px', // Max width at 1440px baseline
        minHeight: 'clamp(400px, 58vh, 534px)', // Responsive height
        borderRadius: '14px',
        border: '2px solid #FFFFFF',
        background: 'rgba(68, 68, 68, 0.5)', // Fallback for Safari
        backdropFilter: 'blur(50px)',
        WebkitBackdropFilter: 'blur(50px)',
        padding: 'clamp(18px, 2.5vh, 28px)', // Responsive padding
      }}
    >
      <h2
        className="font-roboto text-center"
        style={{
          fontSize: 'clamp(18px, 2.5vh, 24px)', // Responsive heading
          fontWeight: 700,
          lineHeight: '100%',
          marginBottom: 'clamp(18px, 3vh, 24px)',
          marginTop: 'clamp(12px, 2vh, 16px)',
        }}
      >
        Verify your phoneNumber
      </h2>

      <p
        className="font-roboto text-left"
        style={{
          fontSize: 'clamp(13px, 2vh, 15px)',
          fontWeight: 400,
          lineHeight: '100%',
          marginBottom: 'clamp(18px, 3vh, 24px)',
        }}
      >
        We’ve sent a verification code to:
      </p>

      <div className="flex items-center justify-start" style={{ gap: '12px' }}>
        <p
          className="font-roboto truncate text-left"
          style={{
            fontSize: 'clamp(14px, 2.2vh, 16px)',
            fontWeight: 500,
            lineHeight: '120%',
            maxWidth: '80%',
          }}
        >
          {userName ?? 'Not provided'}
        </p>
        {onEditInfo && (
          <button
            type="button"
            onClick={onEditInfo}
            className="transition-opacity hover:opacity-80 flex-shrink-0"
            aria-label="Edit signup info"
            style={{
              width: 'clamp(20px, 2.5vw, 24px)',
              height: 'clamp(16px, 2vh, 20px)',
            }}
          >
            <img
              src="/assets/media/images/edit otpmodel.png"
              alt="Edit info"
              className="w-full h-full object-contain pointer-events-none"
            />
          </button>
        )}
      </div>

      {phoneNumber && (
        <p
          className="font-roboto text-left text-white/80"
          style={{
            fontSize: 'clamp(13px, 2vh, 15px)',
            fontWeight: 500,
            lineHeight: '120%',
            marginTop: 'clamp(6px, 1vh, 10px)',
          }}
        >
          {phoneNumber}
        </p>
      )}

      <p
        className="font-roboto mt-6"
        style={{
          fontSize: 'clamp(13px, 2vh, 14px)', // Responsive text
          fontWeight: 500,
          lineHeight: '100%',
          marginTop: 'clamp(20px, 3vh, 24px)',
        }}
      >
        Enter OTP
      </p>

      <div className="flex justify-between" style={{ marginTop: 'clamp(16px, 2.5vh, 16px)', gap: 'clamp(8px, 1.2vw, 12px)' }}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputs.current[index] = el;
            }}
            value={digit}
            onChange={(event) => setDigit(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            inputMode="numeric"
            maxLength={1}
            className="text-center font-roboto font-semibold text-white outline-none focus:ring-2 focus:ring-white/60 transition-all"
            style={{
              width: 'clamp(56px, 8vw, 64px)', // Responsive OTP box
              height: 'clamp(56px, 8vw, 64px)',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              background: 'rgba(255, 255, 255, 0.1)',
              fontSize: 'clamp(20px, 3vw, 22px)', // Responsive font size
            }}
          />
        ))}
      </div>

      {/* Send Again link below OTP boxes */}
      <div className="flex items-center justify-center" style={{ marginTop: 'clamp(10px, 1.8vh, 14px)' }}>
        <button
          type="button"
          onClick={handleResend}
          disabled={resendTimer > 0}
          className={cn(
            'font-roboto underline underline-offset-2',
            resendTimer > 0 ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-80'
          )}
          style={{
            fontSize: 'clamp(11px, 1.8vh, 12px)',
            fontWeight: 500,
          }}
        >
          Send Again
        </button>
      </div>

      <div
        className="mt-6 flex items-center rounded-[14px] bg-white"
        style={{
          minHeight: 'clamp(44px, 6.5vh, 50px)', // Responsive height
          padding: 'clamp(12px, 2vh, 16px) clamp(12px, 2vw, 16px)',
          marginTop: 'clamp(20px, 3vh, 24px)',
        }}
      >
        <div className="flex items-center" style={{ gap: 'clamp(8px, 1.2vw, 12px)', flex: 1 }}>
          <button
            type="button"
            onClick={() => setIsHuman((prev) => !prev)}
            className="flex items-center justify-center rounded-md border border-[#20536D] flex-shrink-0"
            style={{
              width: 'clamp(20px, 3vw, 24px)', // Responsive checkbox
              height: 'clamp(20px, 3vw, 24px)',
              background: isHuman ? '#20536D' : 'transparent',
            }}
          >
            {isHuman && (
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" style={{ width: 'clamp(12px, 2vw, 14px)', height: 'auto' }}>
                <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" />
              </svg>
            )}
          </button>
          <span
            className="font-roboto text-[#20536D]"
            style={{
              fontSize: 'clamp(12px, 1.9vh, 14px)', // Responsive text
              fontWeight: 500,
            }}
          >
            I'm not a robot
          </span>
        </div>
        <img
          src="/assets/media/images/captcha.png"
          alt="Captcha"
          className="flex-shrink-0 ml-auto"
          style={{
            width: 'clamp(20px, 3vw, 24px)', // Responsive icon
            height: 'clamp(20px, 3vw, 24px)',
            objectFit: 'contain',
          }}
        />
      </div>

      <button
        type="button"
        onClick={handleVerify}
        disabled={!canVerify}
        className={cn(
          'mt-6 w-full rounded-[14px] font-roboto text-white transition-opacity',
          canVerify ? 'hover:opacity-90' : 'opacity-50 cursor-not-allowed'
        )}
        style={{
          height: 'clamp(44px, 6.5vh, 50px)', // Responsive height
          background: '#F37135',
          fontSize: 'clamp(13px, 2vh, 14px)', // Responsive text
          fontWeight: 600,
          marginTop: 'clamp(20px, 3vh, 24px)',
        }}
      >
        {isLoading ? 'Verifying...' : 'Verify OTP'}
      </button>

      {/* Bottom resend timer info */}
      <p
        className="font-roboto text-center mt-4"
        style={{
          fontSize: 'clamp(11px, 1.8vh, 12px)',
          fontWeight: 500,
          lineHeight: '100%',
          marginTop: 'clamp(16px, 2.5vh, 16px)',
        }}
      >
        Didn't receive the code?{' '}
        <span className="font-semibold">
          Resend in {resendTimer}s
        </span>
      </p>

    </div>
  );
};

