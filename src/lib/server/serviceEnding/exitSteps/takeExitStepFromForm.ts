import { validateRecordId } from '$lib/data/isUuid';
import { exitStepOrder, isExitStepKind } from '$lib/data/serviceEnding/exitSteps';
import { ukClockAt } from '$lib/data/ukClock';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { takeExitStep, type ExitStepTaking } from './takeExitStep';

const fields = { confirmationId: 'confirmationId', kind: 'kind', detail: 'detail' } as const;

/** Reads the Billing tab's step form, checks each field, and takes the step in the name of the staff member who pressed. */
export async function takeExitStepFromForm(form: FormData, takenBy: string): Promise<ExitStepTaking> {
	const confirmationId = String(form.get(fields.confirmationId) ?? '');
	const kind = String(form.get(fields.kind) ?? '');
	const detail = String(form.get(fields.detail) ?? '');
	const idRefusal = validateRecordId(fields.confirmationId, confirmationId);
	if (idRefusal !== null) return { isTaken: false, reason: idRefusal };
	if (!isExitStepKind(kind)) return { isTaken: false, reason: `kind is one of ${exitStepOrder.join(', ')}.` };
	const today = ukClockAt(new Date()).date;
	return takeExitStep(supabaseServiceClient(), { confirmationId, kind, detail, takenBy, today });
}
