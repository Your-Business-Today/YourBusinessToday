import { fail } from '@sveltejs/kit';
import { backgroundStartKinds } from '$lib/data/backgroundRuns/backgroundStartKind';
import { describeExportStart } from '$lib/data/organisationExport/exportRunLine';
import { organisationExportSourceName } from '$lib/server/organisationExport/organisationExportSource';
import { requireOrganisationManager } from '$lib/server/auth/requireOrganisationManager';
import { signLatestExport } from '$lib/server/organisationExport/signLatestExport';
import { startBackgroundRun } from '$lib/server/backgroundRuns/startBackgroundRun';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions } from './$types';

const notStartedStatus = 503;

/** Export everything starts the export in the background and answers at once; Download signs the links of the latest export. */
export const organisationExportActions = {
	exportData: async ({ locals, params, url }) => {
		const { organisation, user } = await requireOrganisationManager(locals, params.organisationId);
		const sourceName = organisationExportSourceName(organisation.id, user.id);
		const start = await startBackgroundRun(supabaseServiceClient(), url.origin, sourceName);
		if (start.kind === backgroundStartKinds.refused) return fail(notStartedStatus, { message: `The export could not start: ${start.reason}.` });
		return { message: describeExportStart(start.kind) };
	},
	downloadExport: async ({ locals, params }) => {
		const { organisation } = await requireOrganisationManager(locals, params.organisationId);
		return { exportLinks: await signLatestExport(supabaseServiceClient(), organisation) };
	}
} satisfies Actions;
