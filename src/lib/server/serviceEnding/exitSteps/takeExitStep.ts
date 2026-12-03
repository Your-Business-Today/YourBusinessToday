import type { SupabaseClient } from '@supabase/supabase-js';
import { exitStepKinds, type ExitStep, type ExitStepKind } from '$lib/data/serviceEnding/exitSteps';
import { exitStepRefusal } from '$lib/data/serviceEnding/exitStepRefusal';
import type { ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { readServiceEndConfirmation } from '../serviceEndConfirmations';
import { claimExitStep, deliverExitStep } from './claimExitStep';
import { closePortalAccounts } from './closePortalAccounts';
import { exitStepRowOf } from './exitStepRow';
import { oversizedStepRefusal } from './exitStepRecord';
import { readExitStepsOf } from './exitSteps';

/** A step asked for: which confirmation, which step, what the person recorded, who asked and today in the UK. */
export type ExitStepOrder = { confirmationId: string; kind: ExitStepKind; detail: string; takenBy: string | null; today: string };

/** What taking a step answers: it was taken, or the sentence saying why it was not. */
export type ExitStepTaking = { isTaken: true; step: ExitStep } | { isTaken: false; reason: string };

/**
 * Takes one step of a client's exit once, on or after its day: the reminder, the final export delivered, the data
 * deleted or the accounts closed. A step that emails the client is kept before the email goes, so it is never sent
 * twice, and let go again when the email fails. The deletion itself is a person's: this only records it.
 */
export async function takeExitStep(service: SupabaseClient, order: ExitStepOrder): Promise<ExitStepTaking> {
	const confirmation = await readServiceEndConfirmation(service, order.confirmationId);
	if (confirmation === null) return refused(`No end-of-service confirmation ${order.confirmationId} is on file.`);
	const steps = await readExitStepsOf(service, [confirmation.id]);
	const refusal = exitStepRefusal({ confirmation, steps, kind: order.kind, today: order.today, detail: order.detail });
	if (refusal !== null) return refused(refusal);
	const detail = await detailOf(service, confirmation, order);
	const row = await exitStepRowOf(service, confirmation, { ...order, detail });
	const sizeRefusal = oversizedStepRefusal(row);
	if (sizeRefusal !== null) return refused(sizeRefusal);
	const claimed = await claimExitStep(service, row);
	if (claimed === null) return refused('It has already been done.');
	return deliverExitStep(service, claimed);
}

async function detailOf(service: SupabaseClient, confirmation: ServiceEndConfirmation, order: ExitStepOrder): Promise<string> {
	if (order.kind !== exitStepKinds.accountsClosed) return order.detail.trim();
	return closePortalAccounts(service, confirmation.organisationId);
}

function refused(reason: string): ExitStepTaking {
	return { isTaken: false, reason };
}
