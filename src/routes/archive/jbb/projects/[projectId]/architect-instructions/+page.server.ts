import { loadArchitectInstructions } from '$lib/server/legacyArchives/jbb/instructions/architectInstructionsPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadArchitectInstructions(locals.supabase, archive, params.projectId);
};
