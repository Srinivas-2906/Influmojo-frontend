'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { FooterProps, ContactFormData } from './Footer.types';

export const Footer = ({ className }: FooterProps) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    userType: 'creator',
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
      {/* Content Container with 74px padding on sides, max content width 1292px */}
      <div className="relative z-10 w-full mx-auto" style={{ maxWidth: '1440px' }}>
        <div style={{ 
          padding: '0 clamp(16px, 5.14vw, 74px)', // 74/1440 = 5.14vw
          maxWidth: '1440px',
          margin: '0 auto',
        }}>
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
              height: 'clamp(75px, 15.29vh, 113px)', // Increased height: 113px
              opacity: 1,
            }}
          />
        </div>

        {/* Main Content Grid */}
        <div
          className="flex flex-wrap justify-between"
          style={{
            gap: 'clamp(20px, 2.5vw, 36px)', // Reduced gap
            marginBottom: 'clamp(30px, 5.41vh, 40px)', // Reduced bottom margin
          }}
        >
          {/* Left Section: Platform, Company, Information + Follow Us below */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(20px, 3.25vh, 24px)' }}>
            {/* Three columns in a row */}
            <div style={{ display: 'flex', gap: 'clamp(20px, 2.5vw, 36px)' }}>
          
          {/* Platform Column */}
          <div style={{ minWidth: 'clamp(90px, 7.15vw, 103px)', flexShrink: 0 }}>
            <h3
              className="font-poppins font-semibold underline"
              style={{
                fontSize: 'clamp(16px, 2.71vh, 20px)', // 20/739 = 2.71vh
                lineHeight: '1.1', // Responsive - even tighter for laptop screens
                color: '#20536D',
                marginBottom: 'clamp(12px, 2.44vh, 18px)',
              }}
            >
              Platform
            </h3>
            <ul className="flex flex-col" style={{ gap: 'clamp(8px, 1.62vh, 12px)' }}>
              {['For Brands', 'For Influencers', 'How It Works?', 'Pricing'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-poppins hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: 'clamp(14px, 2.17vh, 16px)', // 16/739 = 2.17vh
                      lineHeight: '1.1', // Responsive - even tighter for laptop screens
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
          <div style={{ minWidth: 'clamp(95px, 7.64vw, 110px)', flexShrink: 0 }}>
            <h3
              className="font-poppins font-semibold underline"
              style={{
                fontSize: 'clamp(16px, 2.71vh, 20px)',
                lineHeight: '1.1', // Responsive - even tighter for laptop screens
                color: '#20536D',
                marginBottom: 'clamp(12px, 2.44vh, 18px)',
              }}
            >
              Company
            </h3>
            <ul className="flex flex-col" style={{ gap: 'clamp(8px, 1.62vh, 12px)' }}>
              {['About Us', 'Campaigns', 'Careers', 'Success Stories', "FAQ's"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-poppins hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: 'clamp(14px, 2.17vh, 16px)',
                      lineHeight: '1.1', // Responsive - even tighter for laptop screens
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
          <div style={{ minWidth: 'clamp(115px, 9.65vw, 139px)', flexShrink: 0 }}>
            <h3
              className="font-poppins font-semibold underline"
              style={{
                fontSize: 'clamp(16px, 2.71vh, 20px)',
                lineHeight: '1.1', // Responsive - even tighter for laptop screens
                color: '#20536D',
                marginBottom: 'clamp(12px, 2.44vh, 18px)',
              }}
            >
              Information
            </h3>
            <ul className="flex flex-col" style={{ gap: 'clamp(8px, 1.62vh, 12px)' }}>
              {['Privacy Policy', 'Terms & Conditions'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-poppins hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: 'clamp(14px, 2.17vh, 16px)',
                      lineHeight: '1.1', // Responsive - even tighter for laptop screens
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
              className="font-poppins font-semibold underline"
              style={{
                fontSize: 'clamp(16px, 2.71vh, 20px)',
                lineHeight: '1.1', // Responsive - even tighter for laptop screens
                color: '#20536D',
                marginBottom: 'clamp(12px, 2.44vh, 18px)',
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
                      width: 'clamp(28px, 4.33vh, 32px)', // Reduced size: 32px at Figma
                      height: 'clamp(28px, 4.33vh, 32px)', // Reduced size: 32px at Figma
                    }}
                  />
                </a>
              ))}
            </div>
          </div>
          </div>

          {/* Contacts Column */}
          <div style={{ minWidth: 'clamp(180px, 15vw, 216px)', flexShrink: 0 }}>
            <h3
              className="font-poppins font-semibold underline"
              style={{
                fontSize: 'clamp(16px, 2.71vh, 20px)',
                lineHeight: '1.1', // Responsive - even tighter for laptop screens
                color: '#20536D',
                marginBottom: 'clamp(12px, 2.44vh, 18px)',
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
                    width: 'clamp(12px, 1.89vh, 14px)', // Reduced icon size
                    height: 'clamp(12px, 1.89vh, 14px)',
                    marginTop: '2px',
                  }}
                />
                <span
                  className="font-poppins"
                  style={{
                    fontSize: 'clamp(14px, 2.17vh, 16px)',
                    lineHeight: '1.1', // Responsive - even tighter for laptop screens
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
                    width: 'clamp(12px, 1.89vh, 14px)', // Reduced icon size
                    height: 'clamp(12px, 1.89vh, 14px)',
                    marginTop: '2px',
                  }}
                />
                <span
                  className="font-poppins"
                  style={{
                    fontSize: 'clamp(14px, 2.17vh, 16px)',
                    lineHeight: '1.1', // Responsive - even tighter for laptop screens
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
                    width: 'clamp(12px, 1.89vh, 14px)', // Reduced icon size
                    height: 'clamp(12px, 1.89vh, 14px)',
                    marginTop: '2px',
                    flexShrink: 0,
                  }}
                />
                <span
                  className="font-poppins"
                  style={{
                    fontSize: 'clamp(14px, 2.17vh, 16px)',
                    lineHeight: '1.1', // Responsive - even tighter for laptop screens
                    color: '#20536D',
                    fontWeight: 400,
                    maxWidth: '200px',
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
                }}
              >
                <span
                  className="font-poppins font-semibold"
                  style={{
                    fontSize: 'clamp(10px, 1.62vh, 12px)', // 12/739 = 1.62vh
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
                    width: 'clamp(12px, 1.89vh, 14px)', // Thicker arrow
                    height: 'clamp(12px, 1.89vh, 14px)',
                  }}
                />
              </button>
            </div>
          </div>

          {/* Get in Touch Form */}
          <div style={{ 
            flex: '1 1 auto',
            minWidth: 'clamp(300px, 35.69vw, 514px)', // 514/1440 = 35.69vw
            maxWidth: '514px',
          }}>
            <h3
              className="font-poppins font-semibold underline"
              style={{
                fontSize: 'clamp(16px, 2.71vh, 20px)',
                lineHeight: '1.1', // Responsive - even tighter for laptop screens
                color: '#20536D',
                marginBottom: 'clamp(20px, 4.73vh, 35px)', // 35px gap from title to first input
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
                    className="font-poppins font-semibold"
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
                    className="font-poppins w-full"
                    style={{
                      height: 'clamp(34px, 5.39vh, 39.82px)', // 39.82/739 = 5.39vh
                      padding: 'clamp(8px, 1.59vh, 11.76px)',
                      fontSize: 'clamp(9px, 1.47vh, 10.86px)', // 10.86/739 = 1.47vh
                      lineHeight: '100%',
                      color: 'rgba(32, 83, 109, 0.7)',
                      background: '#FFFFFF',
                      border: '0.9px solid #20536D',
                      borderRadius: 'clamp(5px, 0.98vh, 7.24px)', // 7.24/739 = 0.98vh
                      outline: 'none',
                    }}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col flex-1" style={{ gap: 'clamp(4px, 0.81vh, 6px)' }}>
                  <label
                    className="font-poppins font-semibold"
                    style={{
                      fontSize: 'clamp(11px, 1.71vh, 12.67px)',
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
                    className="font-poppins w-full"
                    style={{
                      height: 'clamp(34px, 5.39vh, 39.82px)',
                      padding: 'clamp(8px, 1.59vh, 11.76px)',
                      fontSize: 'clamp(9px, 1.47vh, 10.86px)',
                      lineHeight: '100%',
                      color: 'rgba(32, 83, 109, 0.7)',
                      background: '#FFFFFF',
                      border: '0.9px solid #20536D',
                      borderRadius: 'clamp(5px, 0.98vh, 7.24px)',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Are you a? and Contact No Row */}
              <div className="flex w-full" style={{ gap: 'clamp(8px, 1.17vw, 16.5px)' }}>
                {/* Are you a? */}
                <div className="flex flex-col flex-1" style={{ gap: 'clamp(10px, 2.03vh, 15px)' }}>
                  <label
                    className="font-poppins font-semibold"
                    style={{
                      fontSize: 'clamp(11px, 1.71vh, 12.67px)',
                      lineHeight: '100%',
                      color: '#20536D',
                    }}
                  >
                    Are you a ?
                  </label>
                  <div className="flex" style={{ gap: 'clamp(16px, 1.67vw, 24px)' }}>
                    {/* Creator Radio */}
                    <label className="flex items-center cursor-pointer" style={{ gap: 'clamp(6px, 0.69vw, 10px)' }}>
                      <input
                        type="radio"
                        name="userType"
                        value="creator"
                        checked={formData.userType === 'creator'}
                        onChange={handleInputChange}
                        className="appearance-none rounded-full cursor-pointer"
                        style={{
                          width: 'clamp(12px, 1.87vh, 13.83px)', // 13.83/739 = 1.87vh
                          height: 'clamp(12px, 1.87vh, 13.83px)',
                          background: formData.userType === 'creator' ? '#F37135' : 'transparent',
                          border: '0.9px solid ' + (formData.userType === 'creator' ? '#F37135' : 'rgba(32, 83, 109, 0.5)'),
                        }}
                      />
                      <span
                        className="font-poppins"
                        style={{
                          fontSize: 'clamp(8px, 1.34vh, 9.88px)', // 9.88/739 = 1.34vh
                          lineHeight: '100%',
                          fontWeight: 500,
                          color: '#20536D',
                        }}
                      >
                        Yes, I am a Creator
                      </span>
                    </label>

                    {/* Brand Radio */}
                    <label className="flex items-center cursor-pointer" style={{ gap: 'clamp(6px, 0.69vw, 10px)' }}>
                      <input
                        type="radio"
                        name="userType"
                        value="brand"
                        checked={formData.userType === 'brand'}
                        onChange={handleInputChange}
                        className="appearance-none rounded-full cursor-pointer"
                        style={{
                          width: 'clamp(12px, 1.87vh, 13.83px)',
                          height: 'clamp(12px, 1.87vh, 13.83px)',
                          background: formData.userType === 'brand' ? '#F37135' : 'transparent',
                          border: '0.9px solid ' + (formData.userType === 'brand' ? '#F37135' : 'rgba(32, 83, 109, 0.5)'),
                        }}
                      />
                      <span
                        className="font-poppins"
                        style={{
                          fontSize: 'clamp(8px, 1.34vh, 9.88px)',
                          lineHeight: '100%',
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
                    className="font-poppins font-semibold"
                    style={{
                      fontSize: 'clamp(11px, 1.71vh, 12.67px)',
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
                    className="font-poppins w-full"
                    style={{
                      height: 'clamp(34px, 5.39vh, 39.82px)',
                      padding: 'clamp(8px, 1.59vh, 11.76px)',
                      fontSize: 'clamp(9px, 1.47vh, 10.86px)',
                      lineHeight: '100%',
                      color: 'rgba(32, 83, 109, 0.7)',
                      background: '#FFFFFF',
                      border: '0.9px solid #20536D',
                      borderRadius: 'clamp(5px, 0.98vh, 7.24px)',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col w-full" style={{ gap: 'clamp(4px, 0.81vh, 6px)' }}>
                <label
                  className="font-poppins font-semibold"
                  style={{
                    fontSize: 'clamp(11px, 1.71vh, 12.67px)',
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
                  className="font-poppins resize-none w-full"
                  style={{
                    height: 'clamp(54px, 9.06vh, 66.96px)', // 66.96/739 = 9.06vh
                    padding: 'clamp(8px, 1.47vh, 10.86px)',
                    fontSize: 'clamp(9px, 1.47vh, 10.86px)',
                    lineHeight: '100%',
                    color: 'rgba(32, 83, 109, 0.7)',
                    background: '#FFFFFF',
                    border: '0.9px solid #20536D',
                    borderRadius: 'clamp(5px, 0.98vh, 7.24px)',
                    outline: 'none',
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="font-poppins self-center hover:opacity-90 transition-opacity"
                style={{
                  width: 'clamp(140px, 12.44vw, 179.18px)', // 179.18/1440 = 12.44vw
                  height: 'clamp(30px, 4.77vh, 35.29px)', // 35.29/739 = 4.77vh
                  background: '#F37135',
                  borderRadius: 'clamp(60px, 12.25vh, 90.49px)', // 90.49/739 = 12.25vh
                  fontSize: 'clamp(13px, 2.15vh, 15.92px)', // 15.92/739 = 2.15vh
                  fontWeight: 500,
                  lineHeight: '100%',
                  color: '#FFFFFF',
                  border: 'none',
                  cursor: 'pointer',
                  marginTop: 'clamp(10px, 2.03vh, 15px)',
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
            className="font-poppins text-center"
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
            className="font-poppins text-center"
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
      </div>
    </footer>
  );
};

