'use client';

import React from "react";
import { HeroSection } from "@/components/ui/organisms/HeroSection";
import { CTASection } from "@/components/ui/organisms/CTASection";
import { StatsSection } from "@/components/ui/organisms/StatsSection";
import { HeyFamSection } from "@/components/ui/organisms/HeyFamSection";

/**
 * Landing Page - Complete landing page with all sections
 */
export default function LandingPage() {
	const handleInfluencerSignup = () => {
		console.log('Navigate to influencer signup');
		// Navigate to /signup-creator
	};

	const handleBrandSignup = () => {
		console.log('Navigate to brand signup');
		// Navigate to /signup-brand
	};

	return (
		<div className="w-full min-h-screen bg-[#F8F4E8] relative">
			{/* Hero Section */}
			<HeroSection
				backgroundImage="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/P9rchu1gMB/722yx9gv_expires_30_days.png"
				showNavbar={true}
				showLoginModal={true}
				showSearchBar={true}
				showHeroText={true}
			/>

			{/* CTA Section - "Where Brands and Influencers Grow Together" */}
			<div className="relative z-10">
				<CTASection 
					onInfluencerClick={handleInfluencerSignup}
					onBrandClick={handleBrandSignup}
				/>
			</div>

			{/* Statistics Section */}
			<div className="relative z-10">
				<StatsSection />
			</div>

			{/* Hey FAM Section - Below Stats */}
			<div className="relative z-10 bg-white">
				<HeyFamSection />
			</div>
		</div>
	);
}

