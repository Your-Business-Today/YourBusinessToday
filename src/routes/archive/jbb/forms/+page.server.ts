import { formChipAskedFor, formFolderAskedFor } from '$lib/legacyArchives/jbb/forms/formChips';
import { readFormFoldersIn, readFormSubmissionsIn } from '$lib/server/legacyArchives/jbb/forms/formsReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const chip = formChipAskedFor(url);
	const folderId = formFolderAskedFor(url);
	if (archive === null) return { submissions: [], folders: [], chip, folderId };
	const [submissions, folders] = await Promise.all([readFormSubmissionsIn(locals.supabase, archive), readFormFoldersIn(locals.supabase, archive)]);
	return { submissions, folders, chip, folderId };
};
