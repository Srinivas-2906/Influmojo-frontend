'use client';

import React, { useState } from 'react';
import { SignupNavbar } from '@/components/ui/organisms/SignupNavbar';
import { SignupForm, SignupData } from '@/components/features/auth/SignupForm';
import { OtpVerificationCard } from '@/components/features/auth/OtpVerificationCard';
import { BenefitsSection } from '@/components/ui/organisms/BenefitsSection';
import { AppDownloadSection } from '@/components/ui/organisms/AppDownloadSection';
import { HowItWorksSection } from '@/components/ui/organisms/HowItWorksSection';
import { HowItWorksStep2Section } from '@/components/ui/organisms/HowItWorksStep2Section';
import { HowItWorksStep3Section } from '@/components/ui/organisms/HowItWorksStep3Section';
import { AvailableCampaignsSection } from '@/components/ui/organisms/AvailableCampaignsSection';
import { FeaturedInfluencersSection } from '@/components/ui/organisms/FeaturedInfluencersSection';
import { TestimonialsSection } from '@/components/ui/organisms/TestimonialsSection';
import { InfluencerMovementSection } from '@/components/ui/organisms/InfluencerMovementSection';
import { Footer } from '@/components/ui/organisms/Footer';
import { authAPI } from '@/services/apiService';

/**
 * Signup Influencer Page - Two-column layout with marketing content and signup form
 */
export default function SignupInfluencerPage() {
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [signupData, setSignupData] = useState<SignupData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handle initial signup form submission
  const handleSignupSuccess = async (data: SignupData) => {
    setIsLoading(true);
    try {
      // Send OTP to the user's mobile number
      const phoneNumber = `${data.countryCode}${data.mobileNumber}`;
      await authAPI.sendOTP(phoneNumber);

      // Store signup data and show OTP verification
      setSignupData(data);
      setShowOtpVerification(true);

      console.log('📱 OTP sent to:', phoneNumber);
    } catch (error) {
      console.error('Error sending OTP:', error);
      alert(error instanceof Error ? error.message : 'Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle OTP verification
  const handleVerifyOtp = async (otp: string) => {
    if (!signupData) return;

    setIsLoading(true);
    try {
      const phoneNumber = `${signupData.countryCode}${signupData.mobileNumber}`;
      const response = await authAPI.verifyOTP(phoneNumber, otp);

      console.log('✅ Verification successful:', response);
      alert('Account created successfully!');
      
      // Redirect to dashboard or profile setup
      // router.push('/dashboard');
    } catch (error) {
      console.error('Error verifying OTP:', error);
      alert(error instanceof Error ? error.message : 'Failed to verify OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle OTP resend
  const handleResendOtp = async () => {
    if (!signupData) return;

    setIsLoading(true);
    try {
      const phoneNumber = `${signupData.countryCode}${signupData.mobileNumber}`;
      await authAPI.sendOTP(phoneNumber);
      
      console.log('📱 OTP resent to:', phoneNumber);
      alert('OTP resent successfully!');
    } catch (error) {
      console.error('Error resending OTP:', error);
      alert(error instanceof Error ? error.message : 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle edit info from OTP screen
  const handleEditInfo = () => {
    setShowOtpVerification(false);
  };

  // Handle Google signup
  const handleGoogleSignup = () => {
    console.log('Google signup clicked');
    // Implement Google OAuth flow
  };

  // Handle login navigation
  const handleLoginClick = () => {
    console.log('Login clicked');
    // Navigate to login page or show login modal
  };

  // Handle explore campaigns
  const handleExploreCampaigns = () => {
    console.log('Explore Live Campaigns clicked');
    // Navigate to campaigns page
  };

  return (
    <div className="w-full min-h-screen relative overflow-x-hidden bg-white">
      {/* Fixed SignupNavbar - Above all sections */}
      <div className="relative z-50">
        <SignupNavbar onLoginClick={handleLoginClick} />
      </div>

      {/* Hero Section - Two Column Layout with Background */}
      <section
        className="relative w-full px-4 md:px-[40px]"
        style={{
          minHeight: '100vh', // Full viewport height
          display: 'flex',
          alignItems: 'flex-start', // Align to top instead of center
          paddingTop: 'clamp(120px, 19.53vh, 150px)', // Increased padding - more gap below navbar
          paddingBottom: 'clamp(40px, 6.51vh, 50px)', // Bottom padding
        }}
      >
        {/* Background Image with Overlay - Only for Hero Section */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/assets/media/images/signup%20background.png)',
            opacity: 1,
            zIndex: 0,
          }}
        >
          {/* Dark Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: '#00000033',
            }}
          />
        </div>
          <div className="relative z-10 w-full max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left Column - Marketing Content */}
              <div className="flex flex-col" style={{ 
                paddingTop: 'clamp(140px, 22.79vh, 175px)', // Even further down - push left content down more
                paddingBottom: 'clamp(20px, 3.91vh, 30px)' // Minimal bottom padding
              }}>
                {/* Headline 1 */}
                <h2
                  className="font-roboto text-white"
                  style={{
                    fontWeight: 400, // Reduced from 500 (Regular weight)
                    fontSize: 'clamp(15px, 2.34vh, 18px)', // Reduced for laptop: 18px at 768vh
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    marginBottom: 'clamp(12px, 1.95vh, 15px)', // Reduced gap - closer to main heading
                  }}
                >
                  Influencer, Let's Light Up Your Mojo!
                </h2>

                {/* Main Heading */}
                <h1
                  className="font-roboto-serif text-white"
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(28px, 5.47vh, 42px)', // Reduced: 42px at 768vh (was 54px)
                    lineHeight: '130%', // Increased from 110% for better spacing between lines
                    letterSpacing: '0%',
                    marginBottom: 'clamp(16px, 2.86vh, 22px)', // Reduced gap
                  }}
                >
                  Verified Gigs.
                  <br />
                  Real Brands.
                  <br />
                  Zero Hassle.
                </h1>

                {/* Tagline */}
                <p
                  className="font-roboto text-white"
                  style={{
                    fontWeight: 500,
                    fontSize: 'clamp(13px, 2.08vh, 16px)', // Reduced: 16px at 768vh (was 18px)
                    lineHeight: '140%', // Reduced line-height
                    letterSpacing: '0%',
                    marginBottom: 'clamp(20px, 3.65vh, 28px)', // Reduced gap
                    maxWidth: '420px', // Slightly reduced
                  }}
                >
                  Find trusted collaborations that actually value your work,
                  <br />
                  no DMs, no delays, no drama.
                </p>

                {/* CTA Button */}
                <button
                  onClick={handleExploreCampaigns}
                  className="font-roboto text-white transition-all hover:opacity-90"
                  style={{
                    width: 'clamp(220px, 18vw, 260px)', // Reduced: 260px (was 280px)
                    height: 'clamp(42px, 5.99vh, 46px)', // Reduced: 46px at 768vh (was 51px)
                    borderRadius: '100px',
                    background: '#F37135',
                    border: '1.5px solid #FFFFFF',
                    fontSize: 'clamp(13px, 1.95vh, 15px)', // Reduced: 15px (was 16px)
                    fontWeight: 700,
                    lineHeight: '100%',
                    letterSpacing: '0%',
                  }}
                >
                  Explore Live Campaigns
                </button>
              </div>

              {/* Right Column - Form/OTP Card */}
              <div className="flex justify-center lg:justify-end items-start">
                {showOtpVerification && signupData ? (
                  <OtpVerificationCard
                    userName={signupData.fullName}
                    phoneNumber={`${signupData.countryCode} ${signupData.mobileNumber}`}
                    onVerifySuccess={handleVerifyOtp}
                    onResendOtp={handleResendOtp}
                    onEditInfo={handleEditInfo}
                    isLoading={isLoading}
                  />
                ) : (
                  <SignupForm
                    onSignupSuccess={handleSignupSuccess}
                    onGoogleSignup={handleGoogleSignup}
                    onLoginClick={handleLoginClick}
                    isLoading={isLoading}
                  />
                )}
              </div>
            </div>
          </div>
      </section>

      {/* Benefits Section - Why Join Influmojo */}
      <BenefitsSection />

      {/* How It Works Section - Step 1: Build Your Profile */}
      <HowItWorksSection />

      {/* How It Works Section - Step 2: Find the Right Collabs */}
      <HowItWorksStep2Section />

      {/* How It Works Section - Step 3: Create & Earn */}
      <HowItWorksStep3Section />

      {/* App Download Section */}
      <AppDownloadSection 
        onGooglePlayClick={() => console.log('Google Play clicked')}
        onAppStoreClick={() => console.log('App Store clicked')}
      />

      {/* Available Campaigns Section - with top padding for separation */}
      <div style={{ paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
        <AvailableCampaignsSection
          onViewAll={() => console.log('View All campaigns')}
          onApply={(campaignId) => console.log('Apply to campaign:', campaignId)}
          onView={(campaignId) => console.log('View campaign:', campaignId)}
          onToggleLike={(campaignId) => console.log('Toggle like:', campaignId)}
          className="!px-4 md:!px-[40px]"
        />
      </div>

      {/* Featured Influencers Section - with top padding for separation */}
      <div style={{ paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
        <FeaturedInfluencersSection
          onViewAll={() => console.log('View All featured influencers')}
          className="!px-4 md:!px-[40px]"
        />
      </div>

      {/* Testimonials Section - with top padding for separation */}
      <div style={{ paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
        <TestimonialsSection className="!px-4 md:!px-[40px]" />
      </div>

      {/* Influencer Movement Section - with top padding for separation */}
      <div style={{ paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
        <InfluencerMovementSection
          onJoinClick={() => console.log('Join the Influencer Movement')}
        />
      </div>

      {/* Footer - with top padding for separation */}
      <div style={{ paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
        <Footer />
      </div>
    </div>
  );
}

