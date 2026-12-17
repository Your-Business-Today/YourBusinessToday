import { PartyKinds } from '$lib/legacyArchives/jbb/directory/archivedParty';
import { readPartiesIn } from '$lib/server/legacyArchives/jbb/directory/partiesReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const parties = archive === null ? null : await readPartiesIn(locals.supabase, archive, PartyKinds.architect);
	return { parties };
};
