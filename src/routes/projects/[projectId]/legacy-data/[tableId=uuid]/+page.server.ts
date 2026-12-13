import { loadArchivedTablePage } from '$lib/server/legacyArchives/legacyDataPageLoads';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => loadArchivedTablePage(event);
