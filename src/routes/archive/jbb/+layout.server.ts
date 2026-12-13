import { readJbbArchive, requireJbbArchiveReader } from '$lib/server/legacyArchives/jbb/jbbArchiveReader';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	const reader = await requireJbbArchiveReader(locals, url);
	return { signedInAs: reader.email ?? '', archive: await readJbbArchive(locals) };
};
