'use client';

import React, { useState } from 'react';
import { SignupForm, SignupData } from '@/components/features/auth/SignupForm';
import { OtpModal } from '@/components/features/auth/OtpModal';
import { OtpVerificationCard } from '@/components/features/auth/OtpVerificationCard';
import { TestOtpPrompt } from '@/components/features/auth/TestOtpPrompt';
import { SignupNavbar } from '@/components/ui/organisms/SignupNavbar';
import { BenefitsSection } from '@/components/ui/organisms/BenefitsSection';
import { AppDownloadSection } from '@/components/ui/organisms/AppDownloadSection';
import { HowItWorksScrollContainer } from '@/components/ui/organisms/HowItWorksScrollContainer';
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
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [signupData, setSignupData] = useState<SignupData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const isOverlayActive = showLoginModal;
  const [testOtp, setTestOtp] = useState<string | undefined>(undefined);
  const [showTestOtp, setShowTestOtp] = useState(false);

  // Handle initial signup form submission
  const handleSignupSuccess = async (data: SignupData) => {
    setIsLoading(true);
    try {
      // Send OTP to the user's mobile number
      const phoneNumber = `${data.countryCode}${data.mobileNumber}`;
      const response = await authAPI.sendOTP(phoneNumber);

      // Store signup data and show OTP verification
      setSignupData(data);
      setShowOtpVerification(true);

      // Show test OTP prompt when available
      if (response?.otp) {
        setTestOtp(response.otp);
        setShowTestOtp(true);
      }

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
      setShowOtpVerification(false);
      setSignupData(null);
      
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
      const response = await authAPI.sendOTP(phoneNumber);
      
      console.log('📱 OTP resent to:', phoneNumber);
      alert('OTP resent successfully!');

      if (response?.otp) {
        setTestOtp(response.otp);
        setShowTestOtp(true);
      }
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

  // Handle login click - show login modal
  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  // Handle close login modal
  const handleCloseLoginModal = () => {
    setShowLoginModal(false);
  };

  // Handle explore campaigns
  const handleExploreCampaigns = () => {
    console.log('Explore Live Campaigns clicked');
    // Navigate to campaigns page
  };

  return (
    <div className="w-full min-h-screen relative bg-white" style={{ overflowX: 'hidden' }}>
      {/* Fixed SignupNavbar - Above all sections */}
      <div className="relative z-50">
        <SignupNavbar onLoginClick={handleLoginClick} />
      </div>

      {/* Test OTP system prompt (glass) */}
      <TestOtpPrompt
        isOpen={showTestOtp}
        otp={testOtp}
        phoneNumber={signupData ? `${signupData.countryCode} ${signupData.mobileNumber}` : undefined}
        onClose={() => setShowTestOtp(false)}
      />

      {/* Login Modal - appears when Login button is clicked */}
      {showLoginModal && <OtpModal onClose={handleCloseLoginModal} />}

      {/* OTP inline card is rendered in the right column below */}

      {/* Hero Section - Two Column Layout with Background */}
      <section
        className="relative w-full px-4 md:px-[60px] 2xl:px-[80px]"
        style={{
          minHeight: '100vh', // Full viewport height
          display: 'flex',
          alignItems: 'flex-start', // Align to top instead of center
          paddingTop: 'clamp(100px, 15.63vh, 120px)', // Added padding for sticky navbar
          paddingBottom: 'clamp(40px, 6.51vh, 50px)', // Bottom padding
        }}
      >
        {/* Background Image with Overlay - Same as landing page */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-300"
          style={{
            backgroundImage: 'url(https://storage.googleapis.com/tagjs-prod.appspot.com/v1/P9rchu1gMB/722yx9gv_expires_30_days.png)',
            opacity: 1,
            zIndex: 0,
            filter: isOverlayActive ? 'blur(25px)' : 'none',
            transform: isOverlayActive ? 'scale(1.1)' : 'none',
          }}
        >
          {/* Dark Overlay - Darker to match design */}
          <div
            className="absolute inset-0"
            style={{
              background: 'rgba(0, 0, 0, 0.6)', // Darker overlay 60% opacity
            }}
          />
        </div>

        {/* Dark Overlay - only when login modal is shown */}
        {showLoginModal && (
          <div
            className="fixed inset-0 transition-opacity duration-300 pointer-events-none"
            style={{
              background: 'rgba(0, 0, 0, 0.25)',
              zIndex: 19,
            }}
          />
        )}
          <div 
            className="relative z-10 w-full mx-auto transition-all duration-300" 
            style={{ 
              maxWidth: 'min(1440px, 95vw)',
              filter: showLoginModal ? 'blur(25px)' : 'none',
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
              {/* Left Column - Marketing Content */}
              <div className="flex flex-col justify-end" style={{ 
                minHeight: 'clamp(400px, 60vh, 80vh)',
                paddingTop: 'clamp(40px, 6vh, 80px)',
                paddingBottom: 'clamp(40px, 8vh, 96px)',
                paddingRight: 'clamp(16px, 2.5vw, 40px)'
              }}>
                {/* Main Heading - Large and Bold */}
                <h1
                  className="font-roboto-serif text-white"
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(32px, 5.5vh, 72px)', // Responsive heading
                    lineHeight: '110%',
                    letterSpacing: '-1%',
                    marginBottom: 'clamp(20px, 3vh, 36px)',
                  }}
                >
                  Get Verified Collabs.
                  <br />
                  Get Paid Instantly.
                </h1>

                {/* Tagline */}
                <p
                  className="font-roboto text-white"
                  style={{
                    fontWeight: 300,
                    fontSize: 'clamp(14px, 2.2vh, 20px)',
                    lineHeight: '150%',
                    letterSpacing: '0%',
                    maxWidth: 'clamp(280px, 36vw, 520px)',
                    opacity: 0.95
                  }}
                >
                  Influmojo gives you instant access to brand
                  <br />
                  collaborations - transparent, secure, and hassle-free.
                </p>
              </div>

              {/* Right Column - Form or OTP Card (inline) */}
              <div className="flex justify-center lg:justify-end items-start" style={{ marginTop: 'clamp(20px, 3vh, 32px)' }}>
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

      {/* CTA Button between Benefits and How It Works */}
      <div className="w-full flex justify-center px-4 md:px-[60px] 2xl:px-[80px]" style={{ marginTop: 'clamp(20px, 3vh, 28px)', marginBottom: 'clamp(4px, 0.8vh, 8px)' }}>
        <div style={{ maxWidth: 'min(1440px, 95vw)' }} className="w-full flex justify-center">
          <button
            onClick={handleExploreCampaigns}
            className="font-roboto text-white transition-all hover:opacity-90 flex items-center justify-center"
            style={{
              width: 'clamp(200px, 20vw, 280px)',
              height: 'clamp(40px, 6vh, 51px)',
              borderRadius: '999px',
              background: '#F37135',
              border: 'none',
              fontSize: 'clamp(13px, 2vh, 16px)',
              fontWeight: 600,
              lineHeight: '100%',
              boxShadow: '0px 8px 20px rgba(243, 113, 53, 0.35)',
            }}
          >
            Join the Influencer network
          </button>
        </div>
      </div>

      {/* How It Works Section - All 3 Steps with Sticky Overlay + App Download */}
      <HowItWorksScrollContainer 
        className="mt-[clamp(4px,1vh,8px)]"
        nextSection={
          <AppDownloadSection 
            showBanner
            onGooglePlayClick={() => console.log('Google Play clicked')}
            onAppStoreClick={() => console.log('App Store clicked')}
          />
        }
      />

      {/* Post How-It-Works Container */}
      <div className="w-full bg-white">
        {/* Available Campaigns Section - pulled up to reduce gap */}
        <div style={{ marginTop: '-20vh', paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
          <AvailableCampaignsSection
            onViewAll={() => console.log('View All campaigns')}
            onApply={(campaignId) => console.log('Apply to campaign:', campaignId)}
            onView={(campaignId) => console.log('View campaign:', campaignId)}
            onToggleLike={(campaignId) => console.log('Toggle like:', campaignId)}
            className="!px-4 md:!px-[60px] 2xl:!px-[80px]"
          />
        </div>

        {/* Featured Influencers Section - with top padding for separation */}
        <div style={{ paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
          <FeaturedInfluencersSection
            onViewAll={() => console.log('View All featured influencers')}
            className="!px-4 md:!px-[60px] 2xl:!px-[80px]"
          />
        </div>

        {/* Testimonials Section - with top padding for separation */}
        <div style={{ paddingTop: 'clamp(50px, 7.81vh, 60px)' }}>
          <TestimonialsSection className="!px-4 md:!px-[60px] 2xl:!px-[80px]" />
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
    </div>
  );
}

