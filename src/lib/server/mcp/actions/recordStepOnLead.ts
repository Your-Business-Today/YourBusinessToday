import { describePitchStanding, pitchFilterLabels, pitchSteps, type PitchStep } from '$lib/data/websitePitch/pitchSteps';
import { findLatestWebsiteChecks } from '$lib/server/websiteChecks/websiteCheckStore';
import { findPitchStandings } from '$lib/server/websitePitch/findPitchStandings';
import { getClient } from '$lib/server/clients/getClient';
import { isWebsitePitch } from '$lib/data/websiteCheck/websiteCheck';
import { noSuchClient } from './describeClient';
import { recordPitchStep } from '$lib/server/websitePitch/recordPitchStep';
import { validateRecordId } from '$lib/data/isUuid';
import type { McpCaller } from '../resolveMcpCaller';
import type { PitchStepInput } from '$lib/data/websitePitch/pitchStepRules';

const [firstPitchStep] = pitchSteps;
const notFlagged = 'That lead is not flagged for a website pitch: only a Prospect whose website checked out weak is. list_website_pitch_prospects lists them.';
const noSampleYet = 'No sample site is recorded for that lead yet: record it with record_pitch_sample_built first.';

/** Records a pitch step on a lead flagged for a website pitch, once the steps before it are recorded. */
export async function recordStepOnLead(caller: McpCaller, clientId: string, step: PitchStep, input: PitchStepInput): Promise<string> {
	const idRefusal = validateRecordId('clientId', clientId);
	if (idRefusal !== null) return idRefusal;
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	const [checks, standings] = await Promise.all([
		findLatestWebsiteChecks(caller.supabase, [client.id]),
		findPitchStandings(caller.supabase, [client.id])
	]);
	const latestCheck = checks.get(client.id) ?? null;
	if (!isWebsitePitch(client.stage, latestCheck)) return notFlagged;
	const isFirstStep = step === firstPitchStep;
	if (!isFirstStep && !standings.has(client.id)) return noSampleYet;
	const contactName = await recordPitchStep(caller.supabase, client.id, step, input, caller.accountId);
	const recorded = (await findPitchStandings(caller.supabase, [client.id])).get(client.id) ?? null;
	const nextStep = contactName === null ? 'It has no contact, so no next step was set: add one with add_client_contact.' : `${contactName}'s next step is set.`;
	return `${client.name}: ${pitchFilterLabels[step]} recorded. ${describePitchStanding(recorded)}. ${nextStep}`;
}
