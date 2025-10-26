'use client';

import React from "react";
import { HeroSection } from "@/components/ui/organisms/HeroSection";
import { CTASection } from "@/components/ui/organisms/CTASection";
import { StatsSection } from "@/components/ui/organisms/StatsSection";
import { SearchConnectSection } from "@/components/ui/organisms/SearchConnectSection";
import { HeyFamSection } from "@/components/ui/organisms/HeyFamSection";
import { FeaturedInfluencersSection } from "@/components/ui/organisms/FeaturedInfluencersSection";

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

	const handleSearch = (query: string) => {
		console.log('Search query:', query);
		// Navigate to /search?q=query or handle search
	};

	const handleFilterClick = () => {
		console.log('Filter button clicked');
		// Open filter modal
	};

	const handleCategoryClick = (category: string) => {
		console.log('Category clicked:', category);
		// Navigate to /browse?category=category
	};

	const handleViewAllFeatured = () => {
		console.log('View All Featured clicked');
		// Navigate to /featured or /browse?featured=true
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

		{/* Search Connect Collaborate Section - Below Stats */}
		<div className="relative z-10 bg-white" style={{ 
			paddingTop: 'clamp(20px, 4vh, 30px)', // Reduced - closer to stats
			paddingBottom: 'clamp(20px, 4vh, 30px)',
		}}>
			<SearchConnectSection 
				onSearch={handleSearch}
				onFilterClick={handleFilterClick}
				onCategoryClick={handleCategoryClick}
			/>
		</div>

		{/* Hey FAM Section - Below Search Connect */}
		<div className="relative z-10 bg-white">
			<HeyFamSection />
		</div>

		{/* Featured Influencers Section - Below Hey FAM */}
		<div className="relative z-10 bg-white">
			<FeaturedInfluencersSection onViewAll={handleViewAllFeatured} />
		</div>
		</div>
	);
}

