"use client";

import { useRef, useState } from "react";
import { authAPI } from "@/services/apiService";

interface OtpModalProps {
  onClose?: () => void;
}

export const OtpModal = ({ onClose }: OtpModalProps) => {
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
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
      // In development, show the OTP for testing
      if (response.otp) {
        console.log('📱 OTP for testing:', response.otp);
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      alert(error instanceof Error ? error.message : 'Failed to send OTP. Please try again.');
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
      
      // In development, show the OTP for testing
      if (response.otp) {
        console.log('📱 OTP resent for testing:', response.otp);
      }
      alert('OTP resent successfully');
    } catch (error) {
      console.error('Error resending OTP:', error);
      alert(error instanceof Error ? error.message : 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0" style={{ zIndex: 20 }}>
      {/* Centered modal wrapper - responsive positioning */}
      <div className="relative z-20 flex min-h-full items-center justify-center px-4" style={{ paddingTop: '120px' }}>
        {/* Modal container - exact Figma specifications */}
        <div 
          className="relative text-white w-full max-w-[450px]"
          style={{
            height: "525px",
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
              width: "24px",
              height: "24px",
              top: "-22px",
              right: "-36px",
              opacity: 1,
            }}
          >
            <span
              style={{
                fontSize: "12px",
                lineHeight: "12px",
                opacity: 1,
              }}
            >
              ✕
            </span>
          </button>

          {/* Content - pushed up layout */}
          <div className="px-6 pt-4 pb-4 flex flex-col">
            {/* Title - exact Figma specs */}
            <h2 
              className="font-poppins text-white text-center"
              style={{
                fontSize: "24px",
                fontWeight: "700",
                lineHeight: "100%",
                letterSpacing: "0%",
                marginTop: "16px",
                marginBottom: "16px",
              }}
            >
              Welcome Back
            </h2>

            {/* Subtitle - exact Figma specs */}
            <p 
              className="font-poppins text-white text-center mb-10"
              style={{
                fontSize: "16px",
                fontWeight: "500",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              Log in to your account to continue
            </p>

            {/* Mobile Number Section - exact Figma specs */}
            <div className="mb-8">
              <label 
                className="block font-poppins text-white mb-3"
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                }}
              >
                Mobile Number
              </label>

              {/* Input fields container - exact Figma specs */}
              <div className="flex gap-2 mb-3">
                {/* Country code input - exact Figma specs */}
                <div 
                  className="flex items-center justify-center rounded-[10px] border border-white"
                  style={{
                    width: "64px",
                    height: "50px",
                    background: `
                      linear-gradient(0deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.25)),
                      linear-gradient(0deg, rgba(248, 244, 232, 0.09), rgba(248, 244, 232, 0.09)),
                      linear-gradient(0deg, rgba(68, 68, 68, 0.3), rgba(68, 68, 68, 0.3))
                    `,
                    backdropFilter: "blur(50px)",
                  }}
                >
                  <span className="text-white font-medium">+91</span>
                  <svg className="w-3 h-3 ml-1 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>

                {/* Phone number input - exact Figma specs */}
                <input
                  type="tel"
                  placeholder="Enter your no..."
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 rounded-[10px] border border-white px-3 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-secondary"
                  style={{
                    height: "50px",
                    background: `
                      linear-gradient(0deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.25)),
                      linear-gradient(0deg, rgba(248, 244, 232, 0.09), rgba(248, 244, 232, 0.09)),
                      linear-gradient(0deg, rgba(68, 68, 68, 0.3), rgba(68, 68, 68, 0.3))
                    `,
                    backdropFilter: "blur(50px)",
                  }}
                />
              </div>

              {/* Instruction text - exact Figma specs */}
              <p 
                className="font-poppins text-white/80"
                style={{
                  fontSize: "10px",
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
                {/* Send OTP Button - exact Figma specs */}
                <button
                  onClick={handleSendOtp}
                  disabled={isLoading}
                  className="w-full rounded-[14px] text-white font-poppins flex items-center justify-center gap-2 mb-6 disabled:opacity-50"
                  style={{
                    height: "50px",
                    background: "#F37135",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {/* OTP Icon from Vector.png */}
                  <img 
                    src="/assets/icons/Vector.png" 
                    alt="OTP" 
                    className="w-5 h-5"
                  />
                  {isLoading ? "Sending..." : "Send OTP"}
                </button>

                {/* Separator - exact Figma specs */}
                <div className="flex items-center mb-6">
                  <div className="flex-1 h-px bg-white/30"></div>
                  <span className="px-4 text-white text-sm font-poppins" style={{ fontWeight: "500" }}>or login with</span>
                  <div className="flex-1 h-px bg-white/30"></div>
                </div>

                {/* Gmail Sign In Button - exact Figma specs */}
                <button
                  className="w-full rounded-[14px] bg-white text-[#20536D] font-poppins flex items-center justify-center gap-3 mb-6"
                  style={{
                    height: "50px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {/* Gmail Icon from gmail.png */}
                  <img 
                    src="/gmail.png" 
                    alt="Gmail" 
                    className="w-5 h-5"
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
                {/* OTP Input Section - matching screenshot */}
                <div className="mb-6">
                  <label 
                    className="block font-poppins text-white mb-3"
                    style={{
                      fontSize: "14px",
                      fontWeight: "500",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                    }}
                  >
                    Enter OTP
                  </label>
                  
                  {/* OTP Input Boxes */}
                  <div className="flex gap-3 mb-6 justify-between">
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
                        className="flex-1 max-w-[60px] h-14 text-center text-xl rounded-[10px] border border-white bg-white/10 text-white outline-none focus:ring-2 focus:ring-secondary"
                        style={{
                          background: `
                            linear-gradient(0deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.25)),
                            linear-gradient(0deg, rgba(248, 244, 232, 0.09), rgba(248, 244, 232, 0.09)),
                            linear-gradient(0deg, rgba(68, 68, 68, 0.3), rgba(68, 68, 68, 0.3))
                          `,
                          backdropFilter: "blur(50px)",
                        }}
                      />
                    ))}
                  </div>
                  
                  {/* Send Again Link */}
                  <div className="flex items-center justify-center">
                    <button 
                      className="text-white underline underline-offset-2  hover:text-white/80 font-poppins"
                      style={{
                        fontSize: "13px",
                        fontWeight: "400",
                      }}
                      onClick={() => handleResendOtp()}
                    >
                      Send Again
                    </button>
                  </div>
                </div>

                {/* Verify OTP Button */}
                <button
                  onClick={handleVerifyOtp}
                  disabled={isLoading || otp.join('').length !== 4}
                  className="w-full rounded-[14px] text-white font-poppins flex items-center justify-center gap-2 mb-3 disabled:opacity-50"
                  style={{
                    height: "50px",
                    background: "#F37135",
                    fontSize: "14px",
                    fontWeight: "600",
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

