import { readRightToWorkRegisterIn } from '$lib/server/legacyArchives/jbb/forms/formsRegistersReader';
import { filterAskedFor, filterTabsOf } from '$lib/legacyArchives/jbb/forms/registerFilters';
import { keptDayOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
import { needsALookOf } from '$lib/legacyArchives/jbb/forms/rightToWorkStanding';
import { rightToWorkFilters } from '$lib/legacyArchives/jbb/forms/rightToWorkFilters';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const filter = filterAskedFor(url, rightToWorkFilters);
	if (archive === null) return { asAtDay: '', checks: [], evidenceFileNames: {}, needsALook: '', tabs: [], selectedKey: filter.key };
	const asAtDay = keptDayOf(archive.exportBuiltAt);
	const { checks, evidenceFileNames } = await readRightToWorkRegisterIn(locals.supabase, archive);
	return {
		asAtDay,
		checks: checks.filter(filter.keeps),
		evidenceFileNames,
		needsALook: needsALookOf(checks, asAtDay),
		tabs: filterTabsOf(rightToWorkFilters, checks),
		selectedKey: filter.key
	};
};
