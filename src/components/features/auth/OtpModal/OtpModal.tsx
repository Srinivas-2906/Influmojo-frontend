"use client";

import { useRef, useState } from "react";
import { authAPI } from "@/services/apiService";
import { TestOtpPrompt } from "../TestOtpPrompt";

interface OtpModalProps {
  onClose?: () => void;
}

export const OtpModal = ({ onClose }: OtpModalProps) => {
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [testOtp, setTestOtp] = useState<string | undefined>(undefined);
  const [showTestOtp, setShowTestOtp] = useState(false);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[i] = d;
    setOtp(next);
    if (d && i < 3) inputs.current[i + 1]?.focus();
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) inputs.current[i - 1]?.focus();
    if (e.key === "ArrowLeft" && i > 0) inputs.current[i - 1]?.focus();
    if (e.key === "ArrowRight" && i < 3) inputs.current[i + 1]?.focus();
  };

  const onPaste: React.ClipboardEventHandler<HTMLInputElement> = (e) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!text) return;
    const next = text.split("");
    while (next.length < 4) next.push("");
    setOtp(next);
    inputs.current[Math.min(text.length, 3)]?.focus();
    e.preventDefault();
  };

  const handleSendOtp = async () => {
    if (!phoneNumber.trim()) {
      alert("Please enter your mobile number");
      return;
    }

    setIsLoading(true);
    try {
      // Use the existing authAPI service
      const response = await authAPI.sendOTP(`+91${phoneNumber}`);
      
      setIsOtpSent(true);
      
      // Show test OTP prompt when available
      if (response?.otp) {
        setTestOtp(response.otp);
        setShowTestOtp(true);
      }
      
      console.log('📱 OTP sent to:', `+91${phoneNumber}`);
    } catch (error) {
      console.error('Error sending OTP:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to send OTP. Please try again.';
      
      // Check if it's an HTML response error (backend not available)
      if (errorMessage.includes('Non-JSON response') || errorMessage.includes('<!DOCTYPE')) {
        alert('Unable to connect to the server. Please ensure the backend API is running or check your network connection.');
      } else {
        alert(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 4) {
      alert("Please enter complete OTP");
      return;
    }

    setIsLoading(true);
    try {
      // Use the existing authAPI service
      const response = await authAPI.verifyOTP(`+91${phoneNumber}`, otpCode);
      
      // Handle successful login
      console.log('Login successful:', response);
      onClose?.();
    } catch (error) {
      console.error('Error verifying OTP:', error);
      alert(error instanceof Error ? error.message : 'Failed to verify OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setIsLoading(true);
    try {
      // Use the existing authAPI service
      const response = await authAPI.sendOTP(`+91${phoneNumber}`);
      
      // Show test OTP prompt when available
      if (response?.otp) {
        setTestOtp(response.otp);
        setShowTestOtp(true);
      }
      
      console.log('📱 OTP resent to:', `+91${phoneNumber}`);
    } catch (error) {
      console.error('Error resending OTP:', error);
      alert(error instanceof Error ? error.message : 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0" style={{ zIndex: 20 }}>
      {/* Test OTP system prompt (glass) */}
      <TestOtpPrompt
        isOpen={showTestOtp}
        otp={testOtp}
        phoneNumber={phoneNumber ? `+91 ${phoneNumber}` : undefined}
        onClose={() => setShowTestOtp(false)}
      />
      
      {/* Centered modal wrapper - responsive positioning */}
      <div className="relative z-20 flex min-h-full items-center justify-center px-4" style={{ paddingTop: 'clamp(60px, 10vh, 120px)' }}>
        {/* Modal container - responsive sizing */}
        <div 
          className="relative text-white w-full flex flex-col justify-center"
          style={{
            maxWidth: 'clamp(300px, 85vw, 360px)',
            minHeight: 'clamp(350px, 70vh, 480px)',
            height: 'auto',
            borderRadius: "14px",
            border: "2px solid #FFFFFF",
            background: "#4444444D",
            backdropFilter: "blur(50px)",
          }}
        >
          {/* Close button - positioned diagonally higher */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute grid place-items-center rounded-full border border-white  text-white/90 hover:text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary z-30"
            style={{
              width: "clamp(20px, 3vw, 24px)",
              height: "clamp(20px, 3vw, 24px)",
              top: "clamp(-20px, -3.5vw, -22px)",
              right: "clamp(-32px, -5vw, -36px)",
              opacity: 1,
            }}
          >
            <span
              style={{
                fontSize: "clamp(10px, 1.8vw, 12px)",
                lineHeight: "clamp(10px, 1.8vw, 12px)",
                opacity: 1,
              }}
            >
              ✕
            </span>
          </button>

          {/* Content - responsive padding, centered */}
          <div className="px-4 sm:px-6 py-4 flex flex-col justify-center flex-1" style={{ paddingBottom: 'clamp(16px, 3vh, 24px)' }}>
            {/* Title - responsive sizing */}
            <h2 
              className="font-poppins text-white text-center"
              style={{
                fontSize: "clamp(20px, 4vw, 24px)",
                fontWeight: "700",
                lineHeight: "100%",
                letterSpacing: "0%",
                marginTop: "clamp(12px, 2vh, 16px)",
                marginBottom: "clamp(12px, 2vh, 16px)",
              }}
            >
              Welcome Back
            </h2>

            {/* Subtitle - responsive sizing */}
            <p 
              className="font-poppins text-white text-center"
              style={{
                fontSize: "clamp(14px, 2.5vw, 16px)",
                fontWeight: "500",
                lineHeight: "100%",
                letterSpacing: "0%",
                marginBottom: "clamp(24px, 4vh, 40px)",
              }}
            >
              Log in to your account to continue
            </p>

            {/* Mobile Number Section - responsive spacing */}
            <div style={{ marginBottom: 'clamp(20px, 4vh, 32px)' }}>
              <label 
                className="block font-poppins text-white mb-3"
                style={{
                  fontSize: "clamp(12px, 2vw, 14px)",
                  fontWeight: "500",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                }}
              >
                Mobile Number
              </label>

              {/* Input fields container - exact Figma specs */}
              <div className="flex gap-2 mb-3">
                {/* Country code input - responsive sizing */}
                <div 
                  className="flex items-center justify-center rounded-[10px] border border-white"
                  style={{
                    width: "clamp(56px, 12vw, 64px)",
                    height: "clamp(44px, 6vh, 50px)",
                    background: "transparent",
                  }}
                >
                  <span className="text-white font-medium">+91</span>
                  <svg className="w-3 h-3 ml-1 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>

                {/* Phone number input - responsive sizing */}
                <input
                  type="tel"
                  placeholder="Enter your no..."
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 rounded-[10px] border border-white px-3 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-secondary"
                  style={{
                    height: "clamp(44px, 6vh, 50px)",
                    fontSize: "clamp(13px, 2vw, 14px)",
                    background: "transparent",
                  }}
                />
              </div>

              {/* Instruction text - exact Figma specs */}
              <p 
                className="font-poppins text-white/80"
                style={{
                  fontSize: "clamp(9px, 1.5vw, 10px)",
                  fontWeight: "500",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                }}
              >
                We'll send a one-time OTP to this number for verification
              </p>
            </div>

            {/* Conditional content based on OTP sent state */}
            {!isOtpSent ? (
              <>
                {/* Send OTP Button - responsive sizing */}
                <button
                  onClick={handleSendOtp}
                  disabled={isLoading}
                  className="w-full rounded-[14px] text-white font-poppins flex items-center justify-center gap-2 disabled:opacity-50"
                  style={{
                    height: "clamp(44px, 6vh, 50px)",
                    background: "#F37135",
                    fontSize: "clamp(13px, 2vw, 14px)",
                    fontWeight: "600",
                    marginBottom: "clamp(20px, 4vh, 24px)",
                  }}
                >
                  {/* OTP Icon from Vector.png */}
                  <img 
                    src="/assets/icons/Vector.png" 
                    alt="OTP" 
                    style={{
                      width: 'clamp(18px, 3vw, 20px)',
                      height: 'clamp(18px, 3vw, 20px)',
                    }}
                  />
                  {isLoading ? "Sending..." : "Send OTP"}
                </button>

                {/* Separator - responsive spacing */}
                <div className="flex items-center" style={{ marginBottom: "clamp(20px, 4vh, 24px)" }}>
                  <div className="flex-1 h-px bg-white/30"></div>
                  <span className="px-4 text-white text-sm font-poppins" style={{ fontWeight: "500" }}>or login with</span>
                  <div className="flex-1 h-px bg-white/30"></div>
                </div>

                {/* Gmail Sign In Button - responsive sizing */}
                <button
                  className="w-full rounded-[14px] bg-white text-[#20536D] font-poppins flex items-center justify-center gap-3"
                  style={{
                    height: "clamp(44px, 6vh, 50px)",
                    fontSize: "clamp(13px, 2vw, 14px)",
                    fontWeight: "600",
                    marginBottom: "clamp(20px, 4vh, 24px)",
                  }}
                >
                  {/* Google Icon from login-modal */}
                  <img 
                    src="/assets/icons/login-modal/Frame.png" 
                    alt="Google" 
                    style={{
                      width: 'clamp(18px, 3vw, 20px)',
                      height: 'clamp(18px, 3vw, 20px)',
                    }}
                  />
                  Sign in with Gmail
                </button>

                {/* Sign up link */}
                <div className="text-center">
                  <p className="font-poppins text-white text-sm" style={{ fontWeight: "500" }}>
                    Don't have an account? <span className="cursor-pointer hover:underline" style={{ fontWeight: "600" }}>Sign up</span>
                  </p>
                </div>
              </>
            ) : (
              <>
                {/* OTP Input Section - responsive spacing */}
                <div style={{ marginBottom: "clamp(20px, 4vh, 24px)" }}>
                  <label 
                    className="block font-poppins text-white mb-3"
                    style={{
                      fontSize: "clamp(12px, 2vw, 14px)",
                      fontWeight: "500",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                    }}
                  >
                    Enter OTP
                  </label>
                  
                  {/* OTP Input Boxes */}
                  <div className="flex gap-2 sm:gap-3 justify-between" style={{ marginBottom: "clamp(16px, 3vh, 24px)" }}>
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
                        className="flex-1 text-center rounded-[10px] border border-white text-white outline-none focus:ring-2 focus:ring-secondary"
                        style={{
                          maxWidth: 'clamp(50px, 12vw, 60px)',
                          height: "clamp(48px, 8vh, 56px)",
                          fontSize: "clamp(18px, 3vw, 20px)",
                          background: "transparent",
                        }}
                      />
                    ))}
                  </div>
                  
                  {/* Send Again Link */}
                  <div className="flex items-center justify-center">
                    <button 
                      className="text-white underline underline-offset-2  hover:text-white/80 font-poppins"
                      style={{
                        fontSize: "clamp(11px, 1.8vw, 13px)",
                        fontWeight: "400",
                      }}
                      onClick={() => handleResendOtp()}
                    >
                      Send Again
                    </button>
                  </div>
                </div>

                {/* Verify OTP Button - responsive sizing */}
                <button
                  onClick={handleVerifyOtp}
                  disabled={isLoading || otp.join('').length !== 4}
                  className="w-full rounded-[14px] text-white font-poppins flex items-center justify-center gap-2 disabled:opacity-50"
                  style={{
                    height: "clamp(44px, 6vh, 50px)",
                    background: "#F37135",
                    fontSize: "clamp(13px, 2vw, 14px)",
                    fontWeight: "600",
                    marginBottom: "clamp(12px, 2vh, 16px)",
                  }}
                >
                  {isLoading ? "Verifying..." : "Verify OTP"}
                </button>

                {/* Resend Timer */}
                <div className="text-center pb-2">
                  <p className="font-poppins text-white text-sm" style={{ fontWeight: "400" }}>
                    Didn't receive the code? <span className="font-semibold">Resend in 33s</span>
                  </p>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

