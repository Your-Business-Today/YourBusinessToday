import type { SupabaseClient } from '@supabase/supabase-js';
import { callFailureSummary, type CallFailureSummary } from '$lib/data/phoneLines/alerts/callFailureSummary';
import { failurePeriodOf, type FailurePeriod } from '$lib/data/phoneLines/alerts/failurePeriod';
import type { CallGap } from '$lib/data/phoneLines/archivedCall';
import { ukToday } from '$lib/data/ukClock';
import { readAllCallGaps, readCallsForCompanyBetween } from '../archive/readCallArchive';

/** A company's calls over a period sorted into normal and failed, with any stretch the log could not fetch. */
export type CallFailureReading = { period: FailurePeriod; summary: CallFailureSummary; gaps: CallGap[] };

function overlaps(gap: CallGap, period: FailurePeriod): boolean {
	return Date.parse(gap.from) < Date.parse(period.to) && Date.parse(gap.to) > Date.parse(period.from);
}

/** The company's failure summary for the days asked for, the last thirty when none are, or the sentence saying why not. */
export async function readCallFailureSummary(
	supabase: SupabaseClient,
	organisationId: string,
	firstDay: string | null,
	lastDay: string | null
): Promise<CallFailureReading | string> {
	const period = failurePeriodOf(firstDay, lastDay, ukToday());
	if (typeof period === 'string') return period;
	const [calls, gaps] = await Promise.all([readCallsForCompanyBetween(supabase, organisationId, period.from, period.to), readAllCallGaps(supabase)]);
	const summarised = calls.map((call) => ({ ...call, hasTranscript: call.transcript.trim() !== '' }));
	return { period, summary: callFailureSummary(summarised), gaps: gaps.filter((gap) => overlaps(gap, period)) };
}
