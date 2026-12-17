import { reviewLimits } from '$lib/data/businessProfiles/businessProfileReview';
import { reviewBusinessProfile } from '$lib/server/businessProfiles/reviewBusinessProfile';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import { describeReview } from './describeProfileReviews';
import { organisationIdField } from './organisationDetailsFields';

const ratingField = {
	type: 'integer',
	minimum: reviewLimits.fewestStars,
	maximum: reviewLimits.mostStars,
	description: `How many stars, ${reviewLimits.fewestStars} to ${reviewLimits.mostStars}`
};
const wordsField = { type: 'string', maxLength: reviewLimits.longestWords, description: 'What the reviewer says about the work, in their words' };

export const businessProfileReviewActions: McpAction[] = [
	{
		name: 'review_business_profile',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "leave your review of another organisation's published business profile, stars and words, or change the one you left; the same as the form on the business's page",
		guidance: 'Write only what the person says, in their words, with the stars they give. Nobody reviews their own organisation; one review each, and writing again changes it.',
		inputSchema: objectSchema({ organisationId: organisationIdField, rating: ratingField, words: wordsField }, ['organisationId', 'rating', 'words']),
		run: async (caller, input) => {
			const reviewed = await reviewBusinessProfile(caller.supabase, caller, readText(input, 'organisationId'), input);
			if ('refusal' in reviewed) return reviewed.refusal;
			return `Your review is kept:\n${describeReview(reviewed)}`;
		}
	}
];
