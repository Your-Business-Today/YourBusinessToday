import type { PayRun } from '$lib/data/books/payRuns/payRun';
import type { PayRunDraft } from '$lib/data/books/payRuns/payRunDraft';
import { ukClockAt } from '$lib/data/ukClock';
import { validateIsoDate } from '$lib/data/books/isoDate';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readPayRunDraft } from './drawUpPayRun';
import { findPayRuns } from './payRunRecords';

/** The books' own pages have let the person in already, so the service client may read who approves bills. */
const afterAccessCheck = () => supabaseServiceClient();

/** The day asked for in the address, or today on a UK clock when none, or none that is a day, was asked for. */
function payOnAsked(searchParams: URLSearchParams): string {
	const asked = searchParams.get('payOn') ?? '';
	const isDay = validateIsoDate('payOn', asked) === null;
	return isDay ? asked : ukClockAt(new Date()).date;
}

/** What a run on the asked day could pay, and the runs drawn up so far. */
export async function readPayRunsOnPage(organisationId: string, searchParams: URLSearchParams): Promise<{ draft: PayRunDraft; runs: PayRun[] }> {
	const supabase = afterAccessCheck();
	const [draft, runs] = await Promise.all([readPayRunDraft(supabase, organisationId, payOnAsked(searchParams)), findPayRuns(supabase, organisationId)]);
	return { draft, runs };
}
