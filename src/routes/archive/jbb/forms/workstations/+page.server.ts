import { readWorkstationActionsIn } from '$lib/server/legacyArchives/jbb/forms/formsRegistersReader';
import { filterAskedFor, filterTabsOf } from '$lib/legacyArchives/jbb/forms/registerFilters';
import { workstationFilters } from '$lib/legacyArchives/jbb/forms/archivedWorkstationAction';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const filter = filterAskedFor(url, workstationFilters);
	if (archive === null) return { actions: [], tabs: [], selectedKey: filter.key };
	const actions = await readWorkstationActionsIn(locals.supabase, archive);
	return { actions: actions.filter(filter.keeps), tabs: filterTabsOf(workstationFilters, actions), selectedKey: filter.key };
};
