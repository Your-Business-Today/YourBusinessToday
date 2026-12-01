import type { SupabaseClient } from '@supabase/supabase-js';
import { pitchStepEventKinds, pitchStepOfEvent, pitchSteps, type PitchStanding } from '$lib/data/websitePitch/pitchSteps';
import type { ClientEventKind } from '$lib/server/clients/clientEventRecord';

type PitchEventRow = { client_id: string; kind: ClientEventKind; detail: Record<string, unknown>; created_at: string };

const pitchEventKinds = pitchSteps.map((step) => pitchStepEventKinds[step]);

/** Each client's latest pitch step, read from its history, by client id. */
export async function findPitchStandings(supabase: SupabaseClient, clientIds: string[]): Promise<Map<string, PitchStanding>> {
	const standings = new Map<string, PitchStanding>();
	if (clientIds.length === 0) return standings;
	const { data, error } = await supabase
		.from('client_events')
		.select('client_id, kind, detail, created_at')
		.in('client_id', clientIds)
		.in('kind', pitchEventKinds)
		.order('created_at', { ascending: false });
	if (error) throw error;
	for (const row of data as PitchEventRow[]) {
		const standing = standingOf(row);
		if (standing !== null && !standings.has(row.client_id)) standings.set(row.client_id, standing);
	}
	return standings;
}

function standingOf(row: PitchEventRow): PitchStanding | null {
	const step = pitchStepOfEvent(row.kind);
	if (step === null) return null;
	const { detail } = row;
	const textOf = (field: string) => String(detail[field] ?? '');
	return { step, sampleUrl: textOf('sampleUrl'), sentTo: textOf('sentTo'), day: textOf('day'), recordedAt: row.created_at };
}
