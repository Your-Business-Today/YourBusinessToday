import { downloadArchivedSqlFile } from '$lib/server/legacyArchives/legacyArchiveFilePageLoads';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = (event) => downloadArchivedSqlFile(event);
