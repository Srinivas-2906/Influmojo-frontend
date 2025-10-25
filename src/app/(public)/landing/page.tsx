'use client';

import React from "react";
import { HeroSection } from "@/components/ui/organisms/HeroSection";
import { HeyFamSection } from "@/components/ui/organisms/HeyFamSection";

/**
 * Landing Page - Complete landing page with all sections
 */
export default function LandingPage() {
	return (
		<div className="w-full min-h-screen bg-[#F8F4E8] relative">
			{/* Hero Section */}
			<HeroSection
				backgroundImage="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/P9rchu1gMB/722yx9gv_expires_30_days.png"
				title="Welcome to Influmojo"
				subtitle="Click the Login button in the navbar to see the modal"
				showNavbar={true}
				showLoginModal={true}
			/>

			{/* Hey FAM Section - Below Hero */}
			<div className="relative z-10 bg-white">
				<HeyFamSection />
			</div>
		</div>
	);
}

