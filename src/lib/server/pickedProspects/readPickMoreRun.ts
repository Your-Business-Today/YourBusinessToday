import { pickMoreNowSourceName } from './pickMoreNowSource';
import { readBackgroundRun } from '$lib/server/backgroundRuns/readBackgroundRun';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';

/** How the latest Pick more now stands. The watch run log is read past its row policy, so the caller has already checked the person is staff. */
export function readPickMoreRun(): Promise<BackgroundRun | null> {
	return readBackgroundRun(supabaseServiceClient(), pickMoreNowSourceName);
}
