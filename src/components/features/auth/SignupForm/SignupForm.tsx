'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { SignupFormProps, SignupData } from './SignupForm.types';

export const SignupForm = ({
  onSignupSuccess,
  onGoogleSignup,
  onLoginClick,
  isLoading = false,
  className,
}: SignupFormProps) => {
  const [formData, setFormData] = useState<SignupData>({
    fullName: '',
    mobileNumber: '',
    countryCode: '+91',
    acceptedTerms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName.trim()) {
      alert('Please enter your full name');
      return;
    }
    
    if (!formData.mobileNumber.trim() || formData.mobileNumber.length < 10) {
      alert('Please enter a valid mobile number');
      return;
    }
    
    if (!formData.acceptedTerms) {
      alert('Please accept the Terms & Conditions');
      return;
    }
    
    onSignupSuccess(formData);
  };

  return (
    <div
      className={cn('relative w-full', className)}
      style={{
        width: 'clamp(280px, 85vw, 364px)', // Responsive width from mobile to desktop
        maxWidth: '364px', // Max width at 1440px baseline
        height: 'auto', // Auto height based on content
        borderRadius: '14px', // Exact Figma spec
        background: 'rgba(68, 68, 68, 0.5)', // Fallback for Safari - backdrop-filter might not work
        backdropFilter: 'blur(50px)',
        WebkitBackdropFilter: 'blur(50px)',
        border: '2px solid #FFFFFF',
        padding: 'clamp(16px, 2.5vh, 24px)', // Responsive padding
      }}
    >
      {/* Title */}
      <h2
        className="font-roboto font-bold text-center text-white"
        style={{
          fontSize: 'clamp(18px, 3.13vh, 24px)', // 24px from Figma
          fontWeight: 700,
          lineHeight: '100%',
          letterSpacing: '0%',
          marginBottom: 'clamp(12px, 2.08vh, 16px)', // Gap to subtitle
        }}
      >
        Sign Up as an Influencer
      </h2>

      {/* Subtitle */}
      <p
        className="font-roboto text-center text-white"
        style={{
          fontSize: 'clamp(13px, 2.21vh, 17px)', // Increased size
          fontWeight: 400, // Reduced from 500 (Regular)
          lineHeight: '100%',
          letterSpacing: '0%',
          marginBottom: 'clamp(16px, 2.71vh, 20px)', // Gap to form fields
        }}
      >
        Join thousands of influencers on InfluMojo
      </p>

      <form onSubmit={handleSubmit}>
        {/* Full Name */}
        <div style={{ marginBottom: 'clamp(12px, 2.08vh, 16px)' }}>
          <label
            className="block font-poppins text-white"
            style={{
              fontSize: 'clamp(11px, 1.82vh, 14px)', // 14px from Figma
              fontWeight: 500,
              lineHeight: '100%',
              marginBottom: 'clamp(6px, 1.17vh, 9px)', // Gap to input
            }}
          >
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name..."
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full font-poppins text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-white/50 transition-all"
            style={{
              height: 'clamp(42px, 6.51vh, 50px)', // 50px from Figma
              borderRadius: '10px', // Exact Figma spec
              border: '1px solid #FFFFFF',
              background: 'transparent',
              backdropFilter: 'blur(50px)',
              WebkitBackdropFilter: 'blur(50px)',
              padding: '0 clamp(10px, 0.88vw, 12px)', // 12px horizontal padding
              fontSize: 'clamp(10px, 1.56vh, 12px)', // 12px placeholder from Figma
              fontWeight: 500,
            }}
          />
        </div>

        {/* Mobile Number */}
        <div style={{ marginBottom: 'clamp(10px, 1.69vh, 13px)' }}>
          <label
            className="block font-poppins text-white"
            style={{
              fontSize: 'clamp(11px, 1.82vh, 14px)', // 14px from Figma
              fontWeight: 500,
              lineHeight: '100%',
              marginBottom: 'clamp(6px, 1.17vh, 9px)', // Gap to input
            }}
          >
            Mobile Number
          </label>
          <div className="flex" style={{ gap: 'clamp(12px, 1.67vw, 16px)' }}> {/* Gap between +91 and input */}
            {/* Country Code */}
            <div
              className="flex items-center justify-center font-poppins font-medium text-white"
              style={{
                width: 'clamp(52px, 4.69vw, 64px)', // 64px from Figma
                height: 'clamp(42px, 6.51vh, 50px)', // 50px from Figma
                borderRadius: '10px', // Exact Figma spec
                border: '1px solid #FFFFFF',
                background: 'transparent',
                backdropFilter: 'blur(50px)',
                WebkitBackdropFilter: 'blur(50px)',
                fontSize: 'clamp(11px, 1.69vh, 13px)',
                gap: '4px',
              }}
            >
              <span>+91</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            {/* Phone Input */}
            <input
              type="tel"
              placeholder="Enter your no..."
              value={formData.mobileNumber}
              onChange={(e) =>
                setFormData({ ...formData, mobileNumber: e.target.value.replace(/\D/g, '') })
              }
              maxLength={10}
              className="flex-1 font-poppins text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-white/50 transition-all"
              style={{
                height: 'clamp(42px, 6.51vh, 50px)', // 50px from Figma
                borderRadius: '10px', // Exact Figma spec
                border: '1px solid #FFFFFF',
                background: 'transparent',
                backdropFilter: 'blur(50px)',
                WebkitBackdropFilter: 'blur(50px)',
                padding: '0 clamp(10px, 0.88vw, 12px)', // 12px horizontal padding
                fontSize: 'clamp(10px, 1.56vh, 12px)', // 12px placeholder from Figma
                fontWeight: 500,
              }}
            />
          </div>
          <p
            className="font-poppins text-white"
            style={{
              fontSize: 'clamp(10px, 1.56vh, 12px)', // Adjusted
              fontWeight: 400,
              lineHeight: '120%',
              opacity: 0.8, // #FFFFFFCC
              marginTop: 'clamp(6px, 1.04vh, 8px)',
            }}
          >
            We will send you OTP on this mobile number to verify!
          </p>
        </div>

        {/* Terms & Conditions */}
        <div
          className="flex items-start"
          style={{
            gap: 'clamp(3px, 0.42vw, 6px)', // Closer gap - checkbox very close
            marginBottom: 'clamp(14px, 2.34vh, 18px)',
          }}
        >
          <input
            type="checkbox"
            id="terms"
            checked={formData.acceptedTerms}
            onChange={(e) => setFormData({ ...formData, acceptedTerms: e.target.checked })}
            className="cursor-pointer"
            style={{
              width: 'clamp(11px, 1.66vh, 12.74px)', // 12.74px from Figma
              height: 'clamp(11px, 1.66vh, 12.74px)', // 12.74px from Figma
              marginTop: '2px',
              flexShrink: 0,
              accentColor: '#F37135',
            }}
          />
          <label
            htmlFor="terms"
            className="font-roboto cursor-pointer text-white"
            style={{
              fontSize: 'clamp(11px, 1.82vh, 14px)', // Increased font size
              fontWeight: 400, // Reduced to Regular
              lineHeight: '150%', // 150% from Figma
              opacity: 0.8, // #FFFFFFCC
            }}
          >
            By creating an account, you agree to Influmojo's
            <br />
            <a href="/terms" className="font-roboto underline hover:opacity-80" style={{ 
              color: '#FFFFFF', // White
              fontWeight: 400, // Regular
              fontSize: 'clamp(11px, 1.82vh, 14px)', // Same as main text
              textDecorationStyle: 'dotted',
            }}>
              Terms & Conditions
            </a>{' '}
            and{' '}
            <a href="/privacy" className="font-roboto underline hover:opacity-80" style={{ 
              color: '#FFFFFF', // White
              fontWeight: 400, // Regular
              fontSize: 'clamp(11px, 1.82vh, 14px)', // Same as main text
              textDecorationStyle: 'dotted',
            }}>
              Privacy Policy.
            </a>
          </label>
        </div>

        {/* Sign Up Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full font-poppins text-white flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            height: 'clamp(42px, 6.51vh, 50px)', // 50px from Figma
            borderRadius: '14px', // Exact Figma spec
            background: '#F37135',
            fontSize: 'clamp(11px, 1.82vh, 14px)', // 14px from Figma
            fontWeight: 700, // SemiBold 600 → 700
            lineHeight: '100%',
            marginBottom: 'clamp(14px, 2.34vh, 18px)',
          }}
        >
          {isLoading ? 'Signing up...' : 'Sign Up Free'}
        </button>

        {/* Separator */}
        <div
          className="flex items-center"
          style={{ marginBottom: 'clamp(12px, 2.08vh, 16px)' }}
        >
          <div className="flex-1" style={{ height: '1px', background: '#FFFFFF80' }} /> {/* Exact Figma spec */}
          <span
            className="font-poppins text-white"
            style={{
              fontSize: 'clamp(11px, 1.82vh, 14px)', // Increased size
              fontWeight: 400, // Reduced from 700 (Regular)
              lineHeight: '100%',
              padding: '0 clamp(10px, 1.39vw, 20px)',
            }}
          >
            or signup with
          </span>
          <div className="flex-1" style={{ height: '1px', background: '#FFFFFF80' }} /> {/* Exact Figma spec */}
        </div>

        {/* Google Sign Up */}
        <button
          type="button"
          onClick={onGoogleSignup}
          className="w-full font-poppins flex items-center justify-center transition-all hover:opacity-90"
          style={{
            height: 'clamp(42px, 6.51vh, 50px)', // 50px from Figma
            borderRadius: '14px', // Exact Figma spec
            background: '#FFFFFF',
            border: 'none',
            fontSize: 'clamp(11px, 1.82vh, 14px)', // 14px from Figma
            fontWeight: 700, // SemiBold 600 → 700
            lineHeight: '100%',
            color: '#20536D',
            gap: 'clamp(6px, 0.8vw, 12px)',
            marginBottom: 'clamp(14px, 2.34vh, 18px)',
          }}
        >
          <img src="/assets/icons/gmail.png" alt="Gmail" style={{ width: '18px', height: '16px' }} />
          Sign up with email
        </button>

        {/* Login Link */}
        <div className="text-center">
          <p
            className="font-poppins text-white"
            style={{
              fontSize: 'clamp(11px, 1.82vh, 14px)', // Increased size
              fontWeight: 400, // Reduced from 500
              lineHeight: '100%',
            }}
          >
            Already have an account?{' '}
            <button
              type="button"
              onClick={onLoginClick}
              className="font-poppins underline hover:opacity-80 transition-opacity"
              style={{
                color: '#FFFFFF', // White
                fontWeight: 700, // SemiBold 600 → 700
                fontSize: 'clamp(11px, 1.82vh, 14px)', // Same size as "Already have..."
                textDecorationStyle: 'dotted',
              }}
            >
              Login here
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

