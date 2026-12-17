import { error, fail } from '@sveltejs/kit';
import { isOnOrganisation } from '$lib/data/organisationAccess';
import { readBusinessProfile } from '$lib/server/businessProfiles/readBusinessProfiles';
import { readProfileReviews } from '$lib/server/businessProfiles/readProfileReviews';
import { readSignedInVisitor } from '$lib/server/businessProfiles/readSignedInVisitor';
import { reviewBusinessProfile } from '$lib/server/businessProfiles/reviewBusinessProfile';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, params }) => {
	const reviewer = await readSignedInVisitor(locals);
	const profile = await readBusinessProfile(locals.supabase, params.organisationId);
	if (profile === null) error(notFound, 'Business not found');
	const reviews = await readProfileReviews(locals.supabase, profile.organisationId);
	const isOwnBusiness = isOnOrganisation(reviewer.organisationMemberships, reviewer.accountId, profile.organisationId);
	const ownReview = reviews.find((review) => review.reviewerAccountId === reviewer.accountId) ?? null;
	return { profile, reviews, canReview: profile.isPublished && !isOwnBusiness, ownReview };
};

export const actions = {
	review: async ({ locals, params, request }) => {
		const reviewer = await readSignedInVisitor(locals);
		const given = Object.fromEntries(await request.formData());
		const reviewed = await reviewBusinessProfile(locals.supabase, reviewer, params.organisationId, given);
		if ('refusal' in reviewed) return fail(400, { message: reviewed.refusal });
		return {};
	}
} satisfies Actions;
