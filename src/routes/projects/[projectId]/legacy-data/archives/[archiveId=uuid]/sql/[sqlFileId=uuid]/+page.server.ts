import { loadSqlFileReading } from '$lib/server/legacyArchives/legacyArchiveFilePageLoads';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => loadSqlFileReading(event);
