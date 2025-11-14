'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { FooterProps, ContactFormData } from './Footer.types';

export const Footer = ({ className }: FooterProps) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    isCreator: true,
    isBrand: false,
    contactNo: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  return (
    <footer
      className={cn('w-full relative overflow-hidden', className)}
      style={{
        width: '100%',
        minHeight: 'auto', // Let content determine height
        backgroundColor: '#F8F4E8',
        borderTopLeftRadius: 'clamp(30px, 3.06vw, 44px)', // 44/1440 = 3.06vw
        borderTopRightRadius: 'clamp(30px, 3.06vw, 44px)',
        paddingTop: 'clamp(30px, 5.95vh, 44px)', // 44/739 = 5.95vh
        paddingBottom: 0,
      }}
    >
      {/* Background Image with Opacity - Covers entire footer */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/media/images/footer-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.04, // Very subtle - 4%
          borderTopLeftRadius: 'clamp(30px, 3.06vw, 44px)',
          borderTopRightRadius: 'clamp(30px, 3.06vw, 44px)',
        }}
      />
      {/* Content Container with 60px padding on sides, max content width 1440px */}
      <div className="relative z-10 mx-auto w-full px-4 md:px-[60px] 2xl:px-[80px]" style={{ maxWidth: 'min(1920px, 100vw)' }}>
        {/* Main Logo - Footer Version */}
        <div
          style={{
            marginBottom: 'clamp(40px, 9.2vh, 68px)', // Reduced - Gap from logo to content (243px - 44px - 130.91px ≈ 68px)
          }}
        >
                     <img
             src="/assets/logo/Main Logo- footer.png"
             alt="Influmojo"
             style={{
               width: 'clamp(150px, 15.28vw, 220px)', // Reduced width: 220px
               height: 'clamp(70px, 14.5vh, 105px)', // Reduced height: 105px
               opacity: 1,
             }}
           />
        </div>

        {/* Main Content Grid */}
        <div
          className="flex flex-wrap justify-between"
                      style={{
              gap: 'clamp(16px, 2vw, 28px)', // Further reduced gap
              marginBottom: 'clamp(24px, 4vh, 32px)', // Further reduced bottom margin
            }}
          >
          {/* Left Section: Platform, Company, Information + Follow Us below */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(20px, 3.25vh, 24px)' }}>
            {/* Three columns in a row */}
            <div style={{ display: 'flex', gap: 'clamp(16px, 2vw, 28px)' }}> {/* Reduced gap */}
          
          {/* Platform Column */}
          <div style={{ minWidth: 'clamp(80px, 6.5vw, 90px)', flexShrink: 0 }}>
            <h3
              className="font-roboto font-semibold underline"
              style={{
                fontSize: 'clamp(14px, 2.4vh, 18px)', // Reduced
                lineHeight: '1.1',
                color: '#20536D',
                marginBottom: 'clamp(10px, 2vh, 14px)',
              }}
            >
              Platform
            </h3>
            <ul className="flex flex-col" style={{ gap: 'clamp(6px, 1.3vh, 10px)' }}>
              {['For Brands', 'For Influencers', 'Pricing'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-roboto hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: 'clamp(12px, 1.9vh, 14px)', // Reduced
                      lineHeight: '1.1',
                      color: '#20536D',
                      fontWeight: 400,
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div style={{ minWidth: 'clamp(85px, 7vw, 100px)', flexShrink: 0 }}>
            <h3
              className="font-roboto font-semibold underline"
              style={{
                fontSize: 'clamp(14px, 2.4vh, 18px)', // Reduced
                lineHeight: '1.1',
                color: '#20536D',
                marginBottom: 'clamp(10px, 2vh, 14px)',
              }}
            >
              Company
            </h3>
            <ul className="flex flex-col" style={{ gap: 'clamp(6px, 1.3vh, 10px)' }}>
              {['About Us', 'Campaigns', 'Careers', 'Success Stories', "FAQ's"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-roboto hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: 'clamp(12px, 1.9vh, 14px)', // Reduced
                      lineHeight: '1.1',
                      color: '#20536D',
                      fontWeight: 400,
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Column */}
          <div style={{ minWidth: 'clamp(100px, 8.5vw, 120px)', flexShrink: 0 }}>
            <h3
              className="font-roboto font-semibold underline"
              style={{
                fontSize: 'clamp(14px, 2.4vh, 18px)', // Reduced
                lineHeight: '1.1',
                color: '#20536D',
                marginBottom: 'clamp(10px, 2vh, 14px)',
              }}
            >
              Information
            </h3>
            <ul className="flex flex-col" style={{ gap: 'clamp(6px, 1.3vh, 10px)' }}>
              {['Privacy Policy', 'Terms & Conditions'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-roboto hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: 'clamp(12px, 1.9vh, 14px)', // Reduced
                      lineHeight: '1.1',
                      color: '#20536D',
                      fontWeight: 400,
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </div>

          {/* Follow Us Section - Below the three columns on the left */}
          <div>
            <h3
              className="font-roboto font-semibold underline"
              style={{
                fontSize: 'clamp(14px, 2.4vh, 18px)', // Reduced
                lineHeight: '1.1',
                color: '#20536D',
                marginBottom: 'clamp(10px, 2vh, 14px)',
              }}
            >
              Follow Us:
            </h3>
            <div
              className="flex items-center"
              style={{
                gap: 'clamp(8px, 1.11vw, 16px)', // Reduced gap between icons
              }}
            >
              {[
                { name: 'insta', alt: 'Instagram' },
                { name: 'facebook', alt: 'Facebook' },
                { name: 'x-footer', alt: 'X (Twitter)' },
                { name: 'linkedin', alt: 'LinkedIn' },
                { name: 'youtube', alt: 'YouTube' },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="hover:opacity-80 transition-opacity flex-shrink-0"
                >
                  <img
                    src={`/assets/icons/${social.name}.png`}
                    alt={social.alt}
                    className="block"
                    style={{
                      width: 'clamp(24px, 3.8vh, 28px)', // Further reduced
                      height: 'clamp(24px, 3.8vh, 28px)', // Further reduced
                    }}
                  />
                </a>
              ))}
            </div>
          </div>
          </div>

          {/* Contacts Column */}
          <div style={{ minWidth: 'clamp(150px, 13vw, 180px)', flexShrink: 0 }}>
            <h3
              className="font-roboto font-semibold underline"
              style={{
                fontSize: 'clamp(14px, 2.4vh, 18px)', // Reduced
                lineHeight: '1.1',
                color: '#20536D',
                marginBottom: 'clamp(10px, 2vh, 14px)',
              }}
            >
              Contacts
            </h3>
            <div className="flex flex-col" style={{ gap: 'clamp(8px, 1.62vh, 12px)' }}>
              {/* Phone */}
              <div className="flex items-start" style={{ gap: 'clamp(6px, 0.69vw, 10px)' }}>
                <img
                  src="/assets/icons/phone.png"
                  alt=""
                  style={{
                    width: 'clamp(10px, 1.6vh, 12px)', // Reduced
                    height: 'clamp(10px, 1.6vh, 12px)', // Reduced
                    marginTop: '2px',
                  }}
                />
                <span
                  className="font-roboto"
                  style={{
                    fontSize: 'clamp(12px, 1.9vh, 14px)', // Reduced
                    lineHeight: '1.1',
                    color: '#20536D',
                    fontWeight: 400,
                  }}
                >
                  +91-99669 90682
                </span>
              </div>

              {/* Email */}
              <div className="flex items-start" style={{ gap: 'clamp(6px, 0.69vw, 10px)' }}>
                <img
                  src="/assets/icons/mail.png"
                  alt=""
                  style={{
                    width: 'clamp(10px, 1.6vh, 12px)', // Reduced
                    height: 'clamp(10px, 1.6vh, 12px)', // Reduced
                    marginTop: '2px',
                  }}
                />
                <span
                  className="font-roboto"
                  style={{
                    fontSize: 'clamp(12px, 1.9vh, 14px)', // Reduced
                    lineHeight: '1.1',
                    color: '#20536D',
                    fontWeight: 400,
                  }}
                >
                  reach@influmojo.com
                </span>
              </div>

              {/* Address */}
              <div className="flex items-start" style={{ gap: 'clamp(6px, 0.69vw, 10px)' }}>
                <img
                  src="/assets/icons/location.png"
                  alt=""
                  style={{
                    width: 'clamp(10px, 1.6vh, 12px)', // Reduced
                    height: 'clamp(10px, 1.6vh, 12px)', // Reduced
                    marginTop: '2px',
                    flexShrink: 0,
                  }}
                />
                <span
                  className="font-roboto"
                  style={{
                    fontSize: 'clamp(12px, 1.9vh, 14px)', // Reduced
                    lineHeight: '1.1',
                    color: '#20536D',
                    fontWeight: 400,
                    maxWidth: 'clamp(160px, 12.5vw, 180px)',
                  }}
                >
                  Flat No. B-303, Sy No 18, Aditya Athena, OU Colony, Golconda, Hyderabad-500008, Telangana.
                </span>
              </div>

              {/* Get Direction Button - No Background */}
              <button
                className="flex items-center hover:opacity-80 transition-opacity"
                style={{
                  gap: 'clamp(4px, 0.56vw, 6px)',
                  marginTop: 'clamp(6px, 1.22vh, 9px)',
                  background: 'transparent', // No background
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  alignSelf: 'flex-start',
                  marginLeft:
                    'calc(clamp(10px, 1.6vh, 12px) + clamp(6px, 0.69vw, 10px))',
                }}
              >
                <span
                  className="font-roboto font-semibold"
                  style={{
                    fontSize: 'clamp(9px, 1.4vh, 11px)', // Reduced
                    lineHeight: '160%',
                    color: '#F37135', // Orange text
                    letterSpacing: '0%',
                  }}
                >
                  GET DIRECTION
                </span>
                                  <img
                  src="/assets/icons/right direction.png"
                  alt=""
                  style={{
                    width: 'clamp(10px, 1.6vh, 12px)', // Reduced
                    height: 'clamp(10px, 1.6vh, 12px)', // Reduced
                  }}
                />
              </button>
            </div>
          </div>

          {/* Get in Touch Form */}
          <div style={{ 
            flex: '1 1 auto',
            minWidth: 'clamp(260px, 32vw, 460px)', // Reduced
            maxWidth: 'clamp(300px, 31.94vw, 460px)',
          }}>
            <h3
              className="font-roboto font-semibold underline"
              style={{
                fontSize: 'clamp(14px, 2.4vh, 18px)', // Reduced
                lineHeight: '1.1',
                color: '#20536D',
                marginBottom: 'clamp(15px, 3.5vh, 28px)', // Reduced
              }}
            >
              Get in Touch
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col w-full" style={{ gap: 'clamp(10px, 1.89vh, 14px)' }}>
              {/* Full Name and Email Row */}
              <div className="flex w-full" style={{ gap: 'clamp(8px, 1.17vw, 16.5px)' }}>
                {/* Full Name */}
                <div className="flex flex-col flex-1" style={{ gap: 'clamp(4px, 0.81vh, 6px)' }}>
                  <label
                    className="font-roboto font-semibold"
                    style={{
                      fontSize: 'clamp(11px, 1.71vh, 12.67px)', // 12.67/739 = 1.71vh
                      lineHeight: '100%',
                      color: '#20536D',
                    }}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your name..."
                    className="font-roboto w-full"
                    style={{
                      height: 'clamp(30px, 4.8vh, 36px)', // Reduced
                      padding: 'clamp(6px, 1.2vh, 9px)', // Reduced
                      fontSize: 'clamp(8px, 1.3vh, 10px)', // Reduced
                      lineHeight: '100%',
                      color: 'rgba(32, 83, 109, 0.7)',
                      background: '#FFFFFF',
                      border: '0.9px solid #20536D',
                      borderRadius: 'clamp(4px, 0.8vh, 6px)', // Reduced
                      outline: 'none',
                    }}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col flex-1" style={{ gap: 'clamp(4px, 0.81vh, 6px)' }}>
                  <label
                    className="font-roboto font-semibold"
                    style={{
                      fontSize: 'clamp(10px, 1.5vh, 12px)', // Reduced
                      lineHeight: '100%',
                      color: '#20536D',
                    }}
                  >
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your E-mail..."
                    className="font-roboto w-full"
                    style={{
                      height: 'clamp(30px, 4.8vh, 36px)', // Reduced
                      padding: 'clamp(6px, 1.2vh, 9px)', // Reduced
                      fontSize: 'clamp(8px, 1.3vh, 10px)', // Reduced
                      lineHeight: '100%',
                      color: 'rgba(32, 83, 109, 0.7)',
                      background: '#FFFFFF',
                      border: '0.9px solid #20536D',
                      borderRadius: 'clamp(4px, 0.8vh, 6px)', // Reduced
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Are you a? and Contact No Row */}
              <div className="flex w-full" style={{ gap: 'clamp(8px, 1.17vw, 16.5px)' }}>
                {/* Are you a? */}
                <div className="flex flex-col flex-1" style={{ gap: 'clamp(8px, 1.6vh, 12px)' }}> {/* Reduced */}
                  <label
                    className="font-roboto font-semibold"
                    style={{
                      fontSize: 'clamp(10px, 1.5vh, 12px)', // Reduced
                      lineHeight: '100%',
                      color: '#20536D',
                    }}
                  >
                  Are you a?
                  </label>
                  <div className="flex" style={{ gap: 'clamp(12px, 1.4vw, 20px)' }}> {/* Reduced */}
                    {/* Creator Checkbox */}
                    <label className="flex items-center cursor-pointer" style={{ gap: 'clamp(6px, 0.69vw, 10px)' }}>
                      <input
                        type="checkbox"
                        name="isCreator"
                        checked={formData.isCreator}
                        onChange={handleCheckboxChange}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          width: 'clamp(14px, 2vh, 16px)',
                          height: 'clamp(14px, 2vh, 16px)',
                          border: '0.9px solid #F37135',
                          borderRadius: '4px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'transparent',
                        }}
                      >
                        {formData.isCreator ? (
                          <svg
                            width="10"
                            height="8"
                            viewBox="0 0 10 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3.777 7.222a.6.6 0 0 1-.424-.176L.178 3.871A.6.6 0 0 1 1.013 3.04l2.71 2.707L8.988.482a.6.6 0 1 1 .848.85L4.2 7.043a.6.6 0 0 1-.423.179h0z"
                              fill="#F37135"
                            />
                          </svg>
                        ) : null}
                      </span>
                      <span
                        className="font-roboto"
                        style={{
                          fontSize: 'clamp(9px, 1.4vh, 11px)',
                          lineHeight: '120%',
                          fontWeight: 500,
                          color: '#20536D',
                        }}
                      >
                        Yes, I am a Creator
                      </span>
                    </label>

                    {/* Brand Checkbox */}
                    <label className="flex items-center cursor-pointer" style={{ gap: 'clamp(6px, 0.69vw, 10px)' }}>
                      <input
                        type="checkbox"
                        name="isBrand"
                        checked={formData.isBrand}
                        onChange={handleCheckboxChange}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          width: 'clamp(14px, 2vh, 16px)',
                          height: 'clamp(14px, 2vh, 16px)',
                          border: '0.9px solid #F37135',
                          borderRadius: '4px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'transparent',
                        }}
                      >
                        {formData.isBrand ? (
                          <svg
                            width="10"
                            height="8"
                            viewBox="0 0 10 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3.777 7.222a.6.6 0 0 1-.424-.176L.178 3.871A.6.6 0 0 1 1.013 3.04l2.71 2.707L8.988.482a.6.6 0 1 1 .848.85L4.2 7.043a.6.6 0 0 1-.423.179h0z"
                              fill="#F37135"
                            />
                          </svg>
                        ) : null}
                      </span>
                      <span
                        className="font-roboto"
                        style={{
                          fontSize: 'clamp(9px, 1.4vh, 11px)',
                          lineHeight: '120%',
                          fontWeight: 500,
                          color: '#20536D',
                        }}
                      >
                        Yes, I am a Brand
                      </span>
                    </label>
                  </div>
                </div>

                {/* Contact No */}
                <div className="flex flex-col flex-1" style={{ gap: 'clamp(4px, 0.81vh, 6px)' }}>
                  <label
                    className="font-roboto font-semibold"
                    style={{
                      fontSize: 'clamp(10px, 1.5vh, 12px)', // Reduced
                      lineHeight: '100%',
                      color: '#20536D',
                    }}
                  >
                    Contact No
                  </label>
                  <input
                    type="tel"
                    name="contactNo"
                    value={formData.contactNo}
                    onChange={handleInputChange}
                    placeholder="Enter your No..."
                    className="font-roboto w-full"
                    style={{
                      height: 'clamp(30px, 4.8vh, 36px)', // Reduced
                      padding: 'clamp(6px, 1.2vh, 9px)', // Reduced
                      fontSize: 'clamp(8px, 1.3vh, 10px)', // Reduced
                      lineHeight: '100%',
                      color: 'rgba(32, 83, 109, 0.7)',
                      background: '#FFFFFF',
                      border: '0.9px solid #20536D',
                      borderRadius: 'clamp(4px, 0.8vh, 6px)', // Reduced
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col w-full" style={{ gap: 'clamp(4px, 0.81vh, 6px)' }}>
                <label
                  className="font-roboto font-semibold"
                  style={{
                    fontSize: 'clamp(10px, 1.5vh, 12px)', // Reduced
                    lineHeight: '100%',
                    color: '#20536D',
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Type Here..."
                  className="font-roboto resize-none w-full"
                  style={{
                    height: 'clamp(48px, 7.8vh, 58px)', // Reduced
                    padding: 'clamp(6px, 1.2vh, 9px)', // Reduced
                    fontSize: 'clamp(8px, 1.3vh, 10px)', // Reduced
                    lineHeight: '100%',
                    color: 'rgba(32, 83, 109, 0.7)',
                    background: '#FFFFFF',
                    border: '0.9px solid #20536D',
                    borderRadius: 'clamp(4px, 0.8vh, 6px)', // Reduced
                    outline: 'none',
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="font-roboto self-center hover:opacity-90 transition-opacity"
                style={{
                  width: 'clamp(120px, 11vw, 160px)', // Reduced
                  height: 'clamp(28px, 4.5vh, 32px)', // Reduced
                  background: '#F37135',
                  borderRadius: 'clamp(50px, 10vh, 75px)', // Reduced
                  fontSize: 'clamp(11px, 1.8vh, 14px)', // Reduced
                  fontWeight: 500,
                  lineHeight: '100%',
                  color: '#FFFFFF',
                  border: 'none',
                  cursor: 'pointer',
                  marginTop: 'clamp(8px, 1.5vh, 12px)', // Reduced
                }}
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright Section - Inside footer container */}
        <div
          style={{
            paddingTop: 'clamp(16px, 3.25vh, 24px)', // Reduced padding
            paddingBottom: 'clamp(16px, 3.25vh, 24px)', // Reduced padding
            borderTop: '1px solid rgba(32, 83, 109, 0.1)',
            marginTop: 'auto',
          }}
        >
          <p
            className="font-roboto text-center"
            style={{
              fontSize: 'clamp(14px, 2.17vh, 16px)',
              lineHeight: '1.15', // Responsive - tighter spacing
              color: '#20536D',
              fontWeight: 400,
              marginBottom: 'clamp(20px, 4.06vh, 30px)', // Reduced gap
            }}
          >
            © 2025 Influmojo. All rights reserved.
          </p>
          <p
            className="font-roboto text-center"
            style={{
              fontSize: 'clamp(14px, 2.17vh, 16px)',
              lineHeight: '1.15', // Responsive - tighter spacing
              color: '#20536D',
              fontWeight: 400,
            }}
          >
            Connecting brands with creators worldwide. Built with ❤️ for the creator economy.
          </p>
        </div>
      </div>
    </footer>
  );
};

