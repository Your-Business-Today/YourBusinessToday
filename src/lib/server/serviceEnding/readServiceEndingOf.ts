import type { SupabaseClient } from '@supabase/supabase-js';
import type { OrganisationServiceEnding } from '$lib/data/serviceEnding/organisationServiceEnding';
import { readExitStepsOf } from './exitSteps/exitSteps';
import { readServiceEndConfirmationsOf } from './serviceEndConfirmations';
import { readServiceEndSendingSwitch } from './serviceEndSending';

/** The organisation's end-of-service confirmations, latest first, the exit steps taken after them, and whether drafts send by themselves. */
export async function readServiceEndingOf(service: SupabaseClient, organisationId: string): Promise<OrganisationServiceEnding> {
	const [confirmations, sending] = await Promise.all([readServiceEndConfirmationsOf(service, organisationId), readServiceEndSendingSwitch(service)]);
	const steps = await readExitStepsOf(service, confirmations.map((confirmation) => confirmation.id));
	return { confirmations, steps, isSendingAutomatic: sending.isAutomatic };
}
