import { openJbbArchiveFile } from '$lib/server/legacyArchives/jbb/jbbArchiveFileOpening';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = (event) => openJbbArchiveFile(event);
