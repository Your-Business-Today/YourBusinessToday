import { organisationExportSourceName } from './organisationExportSource';
import { readBackgroundRun } from '$lib/server/backgroundRuns/readBackgroundRun';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';

/** How this person's latest export of the organisation stands. The run log is read past its row policy, so the caller has checked they manage it. */
export function readExportRun(organisationId: string, exportedBy: string): Promise<BackgroundRun | null> {
	return readBackgroundRun(supabaseServiceClient(), organisationExportSourceName(organisationId, exportedBy));
}
