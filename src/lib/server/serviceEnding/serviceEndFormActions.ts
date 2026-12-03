import { error, fail, type Action } from '@sveltejs/kit';
import { validateRecordId } from '$lib/data/isUuid';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { onlyStaffSetBilling } from '$lib/server/books/organisationBilling/organisationBillingFormActions';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { takeExitStepFromForm } from './exitSteps/takeExitStepFromForm';
import { reworkServiceEnding } from './reworkServiceEnding';
import { sendServiceEndConfirmation } from './sendServiceEndConfirmation';
import { writeServiceEndSendingSwitch } from './serviceEndSending';

export const serviceEndFormFields = { confirmationId: 'confirmationId', isAutomatic: 'isAutomatic' } as const;

const badRequest = 400;
const forbidden = 403;
const switchedOnValue = 'true';
const switchedOffValue = 'false';

async function requireStaffAccount(locals: App.Locals, organisationId: string) {
	const access = await requireOrganisationAccess(locals, organisationId);
	if (!access.isStaff) error(forbidden, onlyStaffSetBilling);
	return access;
}

/** The Billing tab's end-of-service actions: one press to send a draft or take an exit step, work a held one out again, and the switch. Staff only. */
export const serviceEndFormActions = {
	sendServiceEndConfirmation: async ({ locals, params, request }) => {
		const { user } = await requireStaffAccount(locals, params.organisationId);
		const confirmationId = String((await request.formData()).get(serviceEndFormFields.confirmationId) ?? '');
		const refusal = validateRecordId('confirmationId', confirmationId);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		const sent = await sendServiceEndConfirmation(supabaseServiceClient(), confirmationId, user.id);
		if (!sent.isSent) return fail(badRequest, { message: sent.reason });
		return { message: 'Sent, with a copy to consulting@.' };
	},
	takeServiceEndStep: async ({ locals, params, request }) => {
		const { user } = await requireStaffAccount(locals, params.organisationId);
		const taking = await takeExitStepFromForm(await request.formData(), user.id);
		if (!taking.isTaken) return fail(badRequest, { message: taking.reason });
		return { message: 'Done, and kept on the record.' };
	},
	reworkServiceEndConfirmation: async ({ locals, params }) => {
		const { organisation } = await requireStaffAccount(locals, params.organisationId);
		await reworkServiceEnding(supabaseServiceClient(), organisation);
		return { message: 'Worked out again from the billing schedules and the signed contract.' };
	},
	switchServiceEndSending: async ({ locals, params, request }) => {
		const { user } = await requireStaffAccount(locals, params.organisationId);
		const posted = String((await request.formData()).get(serviceEndFormFields.isAutomatic) ?? '');
		const isKnownValue = posted === switchedOnValue || posted === switchedOffValue;
		if (!isKnownValue) return fail(badRequest, { message: 'isAutomatic is true or false.' });
		const isAutomatic = posted === switchedOnValue;
		await writeServiceEndSendingSwitch(supabaseServiceClient(), isAutomatic, user.id);
		return { message: isAutomatic ? 'Drafts now send by themselves each morning.' : 'Drafts now wait for one press each.' };
	}
} satisfies Record<string, Action<{ organisationId: string }>>;
