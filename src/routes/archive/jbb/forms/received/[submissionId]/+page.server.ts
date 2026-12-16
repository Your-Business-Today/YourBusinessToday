import { loadFormSubmission } from '$lib/server/legacyArchives/jbb/forms/formSubmissionPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadFormSubmission(locals.supabase, archive, params.submissionId);
};
