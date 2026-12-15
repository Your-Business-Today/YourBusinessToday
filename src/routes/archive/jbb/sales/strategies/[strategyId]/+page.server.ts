import { error } from '@sveltejs/kit';
import { readStrategyIn } from '$lib/server/legacyArchives/jbb/sales/strategiesReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchStrategy = 'The export kept no strategy at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchStrategy);
	const page = await readStrategyIn(locals.supabase, archive, params.strategyId);
	if (page === null) error(notFound, noSuchStrategy);
	return { page };
};
