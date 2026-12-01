import type { SupabaseClient } from '@supabase/supabase-js';
import { getContactsForClient } from '$lib/server/clients/getContactsForClient';
import { nextActionAfter } from '$lib/data/websitePitch/pitchNextActions';
import { pitchStepEventKinds, type PitchStep } from '$lib/data/websitePitch/pitchSteps';
import { recordClientEvent } from '$lib/server/clients/recordClientEvent';
import type { PitchStepInput } from '$lib/data/websitePitch/pitchStepRules';

/** Writes the step into the client history and sets the lead's next step on its main contact; the contact's name, or null when it has none. */
export async function recordPitchStep(
	supabase: SupabaseClient,
	clientId: string,
	step: PitchStep,
	input: PitchStepInput,
	actorAccountId: string
): Promise<string | null> {
	const detail = Object.fromEntries(Object.entries(input).filter(([, value]) => value !== ''));
	await recordClientEvent(supabase, clientId, pitchStepEventKinds[step], detail, actorAccountId);
	const contacts = await getContactsForClient(supabase, clientId);
	const contact = contacts.find((candidate) => candidate.isPrimary) ?? contacts[0];
	if (contact === undefined) return null;
	const nextStep = nextActionAfter(step, input.day, Date.now());
	const { error } = await supabase
		.from('people')
		.update({ next_action: nextStep.nextAction, next_action_due: nextStep.nextActionDue })
		.eq('id', contact.personId);
	if (error) throw error;
	return contact.name;
}
