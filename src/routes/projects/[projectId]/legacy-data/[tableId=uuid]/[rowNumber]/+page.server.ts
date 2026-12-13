import { loadArchivedRowPage } from '$lib/server/legacyArchives/legacyDataPageLoads';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => loadArchivedRowPage(event);
