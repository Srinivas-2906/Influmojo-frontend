'use client';

import React, { useState } from "react";
import { Navbar } from "@/components/ui/organisms/Navbar";
import { OtpModal } from "@/components/features/auth/OtpModal";

/**
 * Landing Page - Clean background with navbar
 * Shows the OTP login modal when Login button is clicked
 */
export default function LandingPage() {
	const [showLoginModal, setShowLoginModal] = useState(false);

	const handleLoginClick = () => {
		setShowLoginModal(true);
	};

	const handleCloseModal = () => {
		setShowLoginModal(false);
	};

	return (
		<div className="w-full min-h-screen bg-[#F8F4E8] relative overflow-hidden">
			{/* Background Container - with conditional blur */}
			<div 
				className="absolute inset-0 bg-cover bg-center bg-no-repeat"
				style={{
					backgroundImage: "url('https://storage.googleapis.com/tagjs-prod.appspot.com/v1/P9rchu1gMB/722yx9gv_expires_30_days.png')",
					filter: showLoginModal ? 'blur(25px)' : 'none',
					transform: showLoginModal ? 'scale(1.1)' : 'none',
				}}
			/>
			
			{/* Welcome Content - part of background container */}
			<div 
				className="absolute inset-0 flex flex-col items-center justify-center px-4"
				style={{
					filter: showLoginModal ? 'blur(25px)' : 'none',
				}}
			>
				<div className="text-center text-white">
					<h1 className="text-4xl font-bold mb-4">Welcome to Influmojo</h1>
					<p className="text-xl opacity-80">Click the Login button in the navbar to see the modal</p>
				</div>
			</div>
			
			{/* Dark Overlay - only when modal is shown */}
			{showLoginModal && (
				<div 
					className="absolute inset-0"
					style={{
						background: 'rgba(0, 0, 0, 0.25)',
					}}
				/>
			)}
			
			{/* Main Content Container */}
			<div className="relative z-10 w-full min-h-screen flex flex-col">
				
				{/* Navigation - Always on top */}
				<Navbar onLoginClick={handleLoginClick} />
				
			</div>

			{/* Login Modal - appears when Login button is clicked */}
			{showLoginModal && (
				<OtpModal onClose={handleCloseModal} />
			)}
		</div>
	);
}

