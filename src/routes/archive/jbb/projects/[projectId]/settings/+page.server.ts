import { error } from '@sveltejs/kit';
import { paneAskedFor } from '$lib/legacyArchives/jbb/projects/projectSettingsPanes';
import { readArchivedProjectSettings } from '$lib/server/legacyArchives/jbb/projects/archivedProjectSettingsReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const settings = await readArchivedProjectSettings(locals.supabase, archive, params.projectId);
	if (settings === null) error(notFound, noSuchProject);
	return { settings, pane: paneAskedFor(url) };
};
