import { loadArchiveFolderPage } from '$lib/server/legacyArchives/legacyArchiveFilePageLoads';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => loadArchiveFolderPage(event);
