import { error, fail, type Action } from '@sveltejs/kit';
import { billingFormFields, readPostedPause, readPostedSchedule } from '$lib/data/books/billingScheduleFormField';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { changeOrganisationBilling, pauseOrganisationBilling, setUpOrganisationBilling } from './organisationBillingWrites';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { topUpReceptionistMinutes } from '$lib/server/receptionistMinutes/topUpReceptionistMinutes';
import { grantReceptionistMinutes } from '$lib/server/receptionistMinutes/grantReceptionistMinutes';
import { minutesFormFields } from '$lib/data/receptionistMinutes/receptionistMinutes';

export const onlyStaffSetBilling = 'Only Your Business Today staff set what an organisation is billed.';

const onlyManagersBuyMinutes = "Only the company's managers, or Your Business Today staff, buy its receptionist minutes.";

const onlyStaffAssignMinutes = 'Only Your Business Today staff give receptionist minutes free.';

const badRequest = 400;

const forbidden = 403;

async function requireStaffAt(locals: App.Locals, organisationId: string): Promise<Organisation> {
	const { organisation, isStaff } = await requireOrganisationAccess(locals, organisationId);
	if (!isStaff) error(forbidden, onlyStaffSetBilling);
	return organisation;
}

/** Saves, or hands the books' refusal back to the form by name; any other failure is the server's. */
async function savedOrRefused(save: () => Promise<unknown>, savedMessage: string) {
	try {
		await save();
		return { message: savedMessage };
	} catch (failure) {
		if (failure instanceof BooksRefusal) return fail(badRequest, { message: failure.message });
		throw failure;
	}
}

/** The Billing and Minutes tabs' form actions on an organisation's overview, each the same step as its connector action: staff only, but for buying minutes, which the company's managers may. */
export const organisationBillingActions = {
	setUpBilling: async ({ locals, params, request }) => {
		const organisation = await requireStaffAt(locals, params.organisationId);
		const fields = readPostedSchedule((await request.formData()).get(billingFormFields.schedule));
		if (typeof fields === 'string') return fail(badRequest, { message: fields });
		const setUp = () => setUpOrganisationBilling(supabaseServiceClient(), organisation, fields);
		return savedOrRefused(setUp, `Billing set up for ${organisation.name}.`);
	},
	changeBilling: async ({ locals, params, request }) => {
		const organisation = await requireStaffAt(locals, params.organisationId);
		const formData = await request.formData();
		const fields = readPostedSchedule(formData.get(billingFormFields.schedule));
		if (typeof fields === 'string') return fail(badRequest, { message: fields });
		const scheduleId = formData.get(billingFormFields.scheduleId);
		const change = () => changeOrganisationBilling(supabaseServiceClient(), organisation, { ...fields, scheduleId });
		return savedOrRefused(change, `Billing saved for ${organisation.name}.`);
	},
	pauseBilling: async ({ locals, params, request }) => {
		const organisation = await requireStaffAt(locals, params.organisationId);
		const formData = await request.formData();
		const isPaused = readPostedPause(formData.get(billingFormFields.isPaused));
		if (typeof isPaused === 'string') return fail(badRequest, { message: isPaused });
		const scheduleId = formData.get(billingFormFields.scheduleId);
		const pause = () => pauseOrganisationBilling(supabaseServiceClient(), organisation, scheduleId, isPaused);
		return savedOrRefused(pause, isPaused ? 'Billing paused: nothing is raised until it is resumed.' : 'Billing resumed.');
	},
	buyMinutes: async ({ locals, params, request }) => {
		const { organisation, canManage, user } = await requireOrganisationAccess(locals, params.organisationId);
		if (!canManage) error(forbidden, onlyManagersBuyMinutes);
		const minutes = (await request.formData()).get(minutesFormFields.minutes);
		const buy = () => topUpReceptionistMinutes(supabaseServiceClient(), organisation, { minutes }, user.id);
		return savedOrRefused(buy, `Minutes added to ${organisation.name}, and invoiced in Books.`);
	},
	assignMinutes: async ({ locals, params, request }) => {
		const { organisation, isStaff, user } = await requireOrganisationAccess(locals, params.organisationId);
		if (!isStaff) error(forbidden, onlyStaffAssignMinutes);
		const formData = await request.formData();
		const fields = { minutes: formData.get(minutesFormFields.minutes), reason: formData.get(minutesFormFields.reason) };
		const assign = () => grantReceptionistMinutes(supabaseServiceClient(), organisation, fields, user.id);
		return savedOrRefused(assign, `Minutes given to ${organisation.name} free; nothing is invoiced.`);
	}
} satisfies Record<string, Action<{ organisationId: string }>>;
