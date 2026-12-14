import { readTablesOfArchives } from '$lib/server/legacyArchives/supabaseArchiveReading';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const tables = archive === null ? [] : await readTablesOfArchives(locals.supabase, [archive.id]);
	return { tables };
};
