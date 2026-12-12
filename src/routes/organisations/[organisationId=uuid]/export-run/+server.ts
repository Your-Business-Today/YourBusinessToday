import { json } from '@sveltejs/kit';
import { readExportRun } from '$lib/server/organisationExport/readExportRun';
import { requireOrganisationManager } from '$lib/server/auth/requireOrganisationManager';
import type { RequestHandler } from './$types';

/** How the person's latest export stands, read by the Data tab every few seconds while it runs. Managers only. */
export const GET: RequestHandler = async ({ locals, params }) => {
	const { organisation, user } = await requireOrganisationManager(locals, params.organisationId);
	return json(await readExportRun(organisation.id, user.id));
};
