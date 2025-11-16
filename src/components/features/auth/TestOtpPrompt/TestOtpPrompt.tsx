'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { TestOtpPromptProps } from './TestOtpPrompt.types';

export const TestOtpPrompt: React.FC<TestOtpPromptProps> = ({
  isOpen,
  otp,
  phoneNumber,
  onClose,
  autoHideMs = 20000,
  className,
}) => {
  const [copied, setCopied] = useState(false);
  const seconds = useMemo(() => Math.max(1, Math.round(autoHideMs / 1000)), [autoHideMs]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => onClose?.(), autoHideMs);
    return () => clearTimeout(t);
  }, [isOpen, autoHideMs, onClose]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !otp) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(otp);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[70]">
      <div className="absolute inset-0 flex items-center justify-center px-4 pointer-events-auto">
        <div
          className={cn(
            'relative text-white rounded-[20px] border border-white/70 shadow-medium',
            className
          )}
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.10) 100%)',
            backdropFilter: 'blur(60px)',
            WebkitBackdropFilter: 'blur(60px)',
            maxWidth: 'min(520px, 96vw)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.25), 0 0 0 1px rgba(255,255,255,0.08)',
          }}
          role="dialog"
          aria-label="Test OTP"
        >
          {/* Subtle inner glass border */}
          <div
            className="absolute inset-0 rounded-[20px] pointer-events-none"
            style={{
              padding: '1px',
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.15))',
              opacity: 0.65,
            }}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute -top-4 -right-4 grid place-items-center rounded-full border border-white/80 text-white/90 hover:text-white hover:bg-white/15 transition-all"
            style={{ width: 30, height: 30 }}
          >
            ✕
          </button>

          <div className="px-5 sm:px-6 py-4 sm:py-5">
            {/* Header row with pill and number */}
            <div className="flex items-center justify-between gap-3">
              <span
                className="font-roboto text-white/90 rounded-full"
                style={{
                  fontSize: '12px',
                  lineHeight: '120%',
                  padding: '6px 10px',
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 100%)',
                  border: '1px solid rgba(255,255,255,0.35)',
                }}
              >
                Test OTP
              </span>

              {phoneNumber && (
                <span
                  className="font-roboto text-white/95 truncate"
                  style={{
                    fontSize: '12px',
                    lineHeight: '120%',
                    border: '1px solid rgba(255,255,255,0.35)',
                    padding: '6px 10px',
                    borderRadius: '10px',
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 100%)',
                    maxWidth: '70%',
                  }}
                  title={phoneNumber}
                >
                  {phoneNumber}
                </span>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 sm:gap-4">
              <div
                className="flex-1 h-14 sm:h-[64px] rounded-[12px] border grid place-items-center"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.08) 100%)',
                  borderColor: 'rgba(255,255,255,0.55)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), 0 6px 16px rgba(0,0,0,0.25)',
                  padding: '8px 18px',
                }}
              >
                <span
                  className="text-white"
                  style={{
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                    fontSize: '24px',
                    letterSpacing: '0.28em',
                    fontWeight: 600,
                  }}
                >
                  {otp}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-[12px] px-5 sm:px-6 font-roboto text-white hover:opacity-95 active:scale-[0.99] transition flex items-center gap-2"
                style={{
                  height: '56px',
                  background: '#F37135',
                  fontWeight: 600,
                  fontSize: '16px',
                  boxShadow: '0 8px 20px rgba(243, 113, 53, 0.35)',
                }}
              >
                {copied ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M3 10l4 4 10-10" stroke="white" strokeWidth="2" />
                    </svg>
                    Copied
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M16 8H8a2 2 0 00-2 2v8m10-10h2a2 2 0 012 2v8a2 2 0 01-2 2H8m8-10V6a2 2 0 00-2-2H6a2 2 0 00-2 2v10" stroke="white" strokeWidth="2"/>
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 font-roboto text-white/85 flex items-center gap-2" style={{ fontSize: '12px', lineHeight: '120%' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5" opacity="0.8"/>
                <path d="M12 7v5l3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
              </svg>
              This prompt auto-hides in {seconds}s.
            </p>
            <span aria-live="polite" className="sr-only">{copied ? 'OTP copied to clipboard' : ''}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

