import type { Coordinates } from '$lib/data/distance';
import type { ReviewSummary } from './businessProfileReview';

/** What a manager says about their business: everything on the profile but where it was found on the map. */
export type BusinessProfileGiven = {
	tradingName: string;
	description: string;
	skills: string[];
	areaServed: string;
	travelsMiles: number;
	contactEmail: string;
	contactPhone: string;
	website: string;
};

/** One organisation's business profile, as kept and as others read it. */
export type BusinessProfile = BusinessProfileGiven &
	Coordinates & {
		organisationId: string;
		isPublished: boolean;
		updatedAt: string;
	};

/** A published profile that offers the skill asked for and travels to the place asked about, with how its reviews add up. */
export type RecommendedBusiness = { profile: BusinessProfile; milesAway: number; reviews: ReviewSummary };
