import { readEmergencyContactsIn } from '$lib/server/legacyArchives/jbb/compliance/emergencyContactsReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const contacts = archive === null ? [] : await readEmergencyContactsIn(locals.supabase, archive);
	return { contacts };
};
