import { readTrainingRegisterIn } from '$lib/server/legacyArchives/jbb/forms/formsRegistersReader';
import { filterAskedFor, filterTabsOf } from '$lib/legacyArchives/jbb/forms/registerFilters';
import { keptDayOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
import { trainingFiltersOn } from '$lib/legacyArchives/jbb/forms/trainingFilters';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const asAtDay = archive === null ? '' : keptDayOf(archive.exportBuiltAt);
	const filters = trainingFiltersOn(asAtDay);
	const filter = filterAskedFor(url, filters);
	if (archive === null) return { asAtDay, records: [], certificateFileIds: {}, tabs: [], selectedKey: filter.key };
	const { records, certificateFileIds } = await readTrainingRegisterIn(locals.supabase, archive);
	return { asAtDay, records: records.filter(filter.keeps), certificateFileIds, tabs: filterTabsOf(filters, records), selectedKey: filter.key };
};
