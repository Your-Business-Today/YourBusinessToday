import { distanceInMiles, type Coordinates } from '$lib/data/distance';
import type { BusinessProfile, RecommendedBusiness } from './businessProfile';

const wordEndings = /(ers|er|ing|s)$/;
const shortestStem = 3;
const wordBreaks = /[^a-z0-9]+/;

/** A word cut to its root, so builder, builders and building are one trade. */
function stemOf(word: string): string {
	const stem = word.replace(wordEndings, '');
	return stem.length >= shortestStem ? stem : word;
}

function stemsOf(words: string): string[] {
	return words.toLowerCase().split(wordBreaks).filter((word) => word !== '').map(stemOf);
}

/** Whether the profile offers the skill asked for, read from its skills and its trading name. */
export function offersSkill(profile: BusinessProfile, skillAsked: string): boolean {
	const askedStems = stemsOf(skillAsked);
	const offeredStems = new Set([...profile.skills, profile.tradingName].flatMap(stemsOf));
	return askedStems.length > 0 && askedStems.every((stem) => offeredStems.has(stem));
}

/** The published profiles that offer the skill and travel as far as the place, nearest first. */
export function recommendBusinesses(profiles: BusinessProfile[], skillAsked: string, place: Coordinates): RecommendedBusiness[] {
	return profiles
		.filter((profile) => profile.isPublished && offersSkill(profile, skillAsked))
		.map((profile) => ({ profile, milesAway: distanceInMiles(profile, place) }))
		.filter((recommended) => recommended.milesAway <= recommended.profile.travelsMiles)
		.sort((nearer, further) => nearer.milesAway - further.milesAway);
}
