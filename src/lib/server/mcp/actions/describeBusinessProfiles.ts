import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import type { BusinessesFound } from '$lib/server/businessProfiles/findBusinessProfiles';
import { describeDistance } from '$lib/data/distance';
import { describeReviewSummary } from '$lib/data/businessProfiles/reviewSummary';

const publishedWords = { published: 'published, so anyone signed in can find it', notPublished: 'not published, so only the organisation sees it' };

/** One profile in full, as its Claude or anyone finding it reads it. */
export function describeBusinessProfile(profile: BusinessProfile): string {
	const contact = [profile.contactEmail, profile.contactPhone, profile.website].filter((detail) => detail !== '');
	const lines = [
		`${profile.tradingName} (organisationId ${profile.organisationId})`,
		`Skills: ${profile.skills.join(', ')}`,
		`Works from ${profile.areaServed} and travels up to ${profile.travelsMiles} miles`,
		`Contact: ${contact.length === 0 ? 'none given' : contact.join(', ')}`,
		`The profile is ${profile.isPublished ? publishedWords.published : publishedWords.notPublished}.`
	];
	if (profile.description !== '') lines.splice(1, 0, profile.description);
	return lines.join('\n');
}

/** The businesses found for a skill in a place, nearest first, each with how far away it works from. */
export function describeBusinessesFound(skill: string, found: BusinessesFound): string {
	const { place, recommended } = found;
	if (recommended.length === 0) return `No published business offers ${skill} and travels to ${place.name} yet.`;
	const entries = recommended.map(({ profile, milesAway, reviews }) => {
		const indentedProfile = describeBusinessProfile(profile).split('\n').join('\n  ');
		return `- ${indentedProfile}\n  ${describeReviewSummary(reviews)}\n  ${describeDistance(milesAway)} from ${place.name}`;
	});
	return [`Businesses offering ${skill} that travel to ${place.name}, nearest first:`, ...entries].join('\n');
}
