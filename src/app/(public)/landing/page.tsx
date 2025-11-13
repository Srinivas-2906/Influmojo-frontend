'use client';

import React from "react";
import { HeroSection } from "@/components/ui/organisms/HeroSection";
import { CTASection } from "@/components/ui/organisms/CTASection";
import { InfluencerSection } from "@/components/ui/organisms/InfluencerSection";
import { StatsSection } from "@/components/ui/organisms/StatsSection";
import { SearchConnectSection } from "@/components/ui/organisms/SearchConnectSection";
import { HeyFamSection } from "@/components/ui/organisms/HeyFamSection";
import { FeaturedInfluencersSection } from "@/components/ui/organisms/FeaturedInfluencersSection";
import { AvailableCampaignsSection } from "@/components/ui/organisms/AvailableCampaignsSection";
import { BrandsScrollingSection } from "@/components/ui/organisms/BrandsScrollingSection";
import { TestimonialsSection } from "@/components/ui/organisms/TestimonialsSection";
import { StoriesSection } from "@/components/ui/organisms/StoriesSection";
import { AppDownloadSection } from "@/components/ui/organisms/AppDownloadSection";
import { Footer } from "@/components/ui/organisms/Footer";
import { Navbar } from "@/components/ui/organisms/Navbar";
import { InfluMojoAdvantageSection } from "@/components/ui/organisms/InfluMojoAdvantageSection";

/**
 * Landing Page - Complete landing page with all sections
 */
export default function LandingPage() {
	const handleLoginClick = () => {
		console.log('Login clicked');
		// Handle login
	};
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

	const handleHowItWorks = () => {
		console.log('Navigate to how it works');
		// Navigate to /how-it-works or show modal
	};

	const handleInfluencerHowItWorks = () => {
		console.log('Navigate to influencer how it works');
		// Navigate to /how-it-works or show modal
	};

	const handleViewAllCampaigns = () => {
		console.log('View All Campaigns clicked');
		// Navigate to /campaigns or /browse?type=campaign
	};

	const handleCampaignApply = (campaignId: number | string) => {
		console.log('Apply to campaign:', campaignId);
		// Navigate to campaign detail page or show application modal
	};

	const handleCampaignView = (campaignId: number | string) => {
		console.log('View campaign:', campaignId);
		// Navigate to campaign detail page
	};

	const handleCampaignLike = (campaignId: number | string) => {
		console.log('Toggle like campaign:', campaignId);
		// Toggle like state in Redux or API
	};

	const handleViewAllStories = () => {
		console.log('View All Stories clicked');
		// Navigate to /stories or /success-stories
	};

	const handleGooglePlayClick = () => {
		console.log('Navigate to Google Play Store');
		// Open Google Play Store link
	};

	const handleAppStoreClick = () => {
		console.log('Navigate to App Store');
		// Open App Store link
	};

	return (
		<div className="relative w-full min-h-screen bg-white overflow-x-hidden">
			{/* Fixed Navbar */}
			<Navbar onLoginClick={handleLoginClick} />
			
			{/* Hero Section */}
			<HeroSection
				backgroundImage="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/P9rchu1gMB/722yx9gv_expires_30_days.png"
				showNavbar={false}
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

		{/* App Download Section - Below Stats */}
		<div className="relative z-10">
			<AppDownloadSection 
				onGooglePlayClick={handleGooglePlayClick}
				onAppStoreClick={handleAppStoreClick}
			/>
		</div>

		{/* Search Connect Collaborate Section - Below App Download */}
		<div className="relative z-10">
			<SearchConnectSection 
				onSearch={handleSearch}
				onFilterClick={handleFilterClick}
				onCategoryClick={handleCategoryClick}
			/>
		</div>

		{/* Hey FAM Section - Below Search Connect */}
		<div className="relative z-10">
			<HeyFamSection />
		</div>

	{/* Featured Influencers Section - Below Hey FAM */}
	<div className="relative z-10">
		<FeaturedInfluencersSection onViewAll={handleViewAllFeatured} />
	</div>

		{/* InfluMojo Advantage Section */}
		<div className="relative z-10">
			<InfluMojoAdvantageSection
				onPrimaryCta={handleBrandSignup}
				onSecondaryCta={handleHowItWorks}
			/>
		</div>

	{/* Brands Scrolling Section - Below I'm Brand */}
	<div className="relative z-10">
		<BrandsScrollingSection />
	</div>

	{/* Available Campaigns Section - Below Brand Section */}
	<div className="relative z-10">
		<AvailableCampaignsSection 
			onViewAll={handleViewAllCampaigns}
			onApply={handleCampaignApply}
			onView={handleCampaignView}
			onToggleLike={handleCampaignLike}
		/>
	</div>

		{/* Influencer Section - "Get Discovered. Get Paid !" */}
		<div className="relative z-10">
			<InfluencerSection 
				onRegisterInfluencer={handleInfluencerSignup}
				onHowItWorks={handleInfluencerHowItWorks}
			/>
		</div>

		{/* Testimonials Section */}
		<div className="relative z-10">
			<TestimonialsSection />
		</div>

		{/* Stories Section */}
		<div className="relative z-10">
			<StoriesSection onViewAll={handleViewAllStories} />
		</div>

		{/* White Space Gap */}
		<div 
			className="relative z-10 bg-white" 
			style={{ 
				height: 'clamp(40px, 7.31vh, 54px)', // ~54px white gap
			}} 
		/>

		{/* Footer Section */}
		<Footer />
		</div>
	);
}

