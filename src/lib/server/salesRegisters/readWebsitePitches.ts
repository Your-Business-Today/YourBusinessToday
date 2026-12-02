import type { SupabaseClient } from '@supabase/supabase-js';
import { findLatestWebsiteChecks } from '$lib/server/websiteChecks/websiteCheckStore';
import { findPitchStandings } from '$lib/server/websitePitch/findPitchStandings';
import { isWebsitePitch, websitePitchParameter, type WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';
import { pitchFilterOf, readPitchFilter, type PitchFilter, type PitchStanding } from '$lib/data/websitePitch/pitchSteps';
import type { ClientSummary } from '$lib/server/clients/listClients';

/** Which records are flagged for a website pitch, where each pitch stands, and whether the register is filtered to them. */
export type WebsitePitchReading = {
	websiteChecks: Record<string, WebsiteCheck>;
	pitchStandings: Record<string, PitchStanding>;
	pitchCount: number;
	pitchFilterCounts: Record<PitchFilter, number>;
	isPitchOnly: boolean;
	pitchFilter: PitchFilter | null;
};

export async function readWebsitePitches(supabase: SupabaseClient, records: ClientSummary[], url: URL): Promise<WebsitePitchReading> {
	const ids = records.map(({ id }) => id);
	const [checks, standings] = await Promise.all([findLatestWebsiteChecks(supabase, ids), findPitchStandings(supabase, ids)]);
	const websiteChecks = Object.fromEntries(checks);
	const flagged = records.filter((record) => isWebsitePitch(record.stage, websiteChecks[record.id] ?? null));
	const pitchFilterCounts: Record<PitchFilter, number> = { not_started: 0, sample_built: 0, sample_sent: 0, meeting_booked: 0 };
	flagged.forEach(({ id }) => (pitchFilterCounts[pitchFilterOf(standings.get(id) ?? null)] += 1));
	return {
		websiteChecks,
		pitchStandings: Object.fromEntries(standings),
		pitchCount: flagged.length,
		pitchFilterCounts,
		isPitchOnly: url.searchParams.has(websitePitchParameter),
		pitchFilter: readPitchFilter(url.searchParams.get(websitePitchParameter))
	};
}

/** Whether the record shows on the register as the website pitch filter stands. */
export function isShownByPitch(reading: WebsitePitchReading, record: ClientSummary): boolean {
	if (!reading.isPitchOnly) return true;
	if (!isWebsitePitch(record.stage, reading.websiteChecks[record.id] ?? null)) return false;
	if (reading.pitchFilter === null) return true;
	return pitchFilterOf(reading.pitchStandings[record.id] ?? null) === reading.pitchFilter;
}
