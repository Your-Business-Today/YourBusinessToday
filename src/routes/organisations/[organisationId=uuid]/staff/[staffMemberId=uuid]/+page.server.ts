import { error, fail } from '@sveltejs/kit';
import { ukToday } from '$lib/data/ukClock';
import { readStaffRecord } from '$lib/server/staff/readStaffRecord';
import { unlinkedLogins } from '$lib/server/staff/unlinkedLogins';
import { changeStaffRecord } from '$lib/server/staff/changeStaffRecord';
import { grantStaffDocument } from '$lib/server/staff/grantStaffDocument';
import { recordStaffDocument } from '$lib/server/staff/recordStaffDocument';
import { staffFormInput } from '$lib/server/staff/staffFormInput';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { readPersonLeave } from '$lib/server/staff/leave/readPersonLeave';
import { personLeaveFormActions } from '$lib/server/staff/leave/personLeaveFormActions';
import { readPersonAbsence } from '$lib/server/staff/absence/readPersonAbsence';
import { absenceFormActions } from '$lib/server/staff/absence/absenceFormActions';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { documentAdded, recordSaved } from '$lib/components/staff/staffWords';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const badRequest = 400;
const notFound = 404;

export const load: PageServerLoad = async ({ locals, params }) => {
	const supabase = supabaseServiceClient();
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const today = ukToday();
	const [record, leave, absence] = await Promise.all([
		readStaffRecord(supabase, keeper, params.staffMemberId),
		readPersonLeave(supabase, keeper, params.staffMemberId, today),
		readPersonAbsence(supabase, keeper, params.staffMemberId, today)
	]);
	if (record === null || leave === null || absence === null) error(notFound, staffRecordRefusals.noSuchPerson);
	const { member, documents, history, register } = record;
	const isDirector = register.isDirector;
	const logins = isDirector ? await unlinkedLogins(supabase, keeper.organisationId, register.register) : [];
	const managers = register.register.filter((candidate) => candidate.id !== member.id);
	return { member, documents, history, isDirector, logins, managers, everyone: register.register, leave, absence, today };
};

export const actions = {
	saveRecord: async ({ locals, params, request }) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const input = staffFormInput(await request.formData());
		const keeping = await changeStaffRecord(supabaseServiceClient(), keeper, params.staffMemberId, input);
		if (!keeping.isKept) return fail(badRequest, { refusal: keeping.refusal });
		return { message: recordSaved };
	},
	grantDocument: async ({ locals, params, request }) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		const grant = await grantStaffDocument(supabaseServiceClient(), keeper, params.staffMemberId, input);
		if ('refusal' in grant) return fail(badRequest, { message: grant.refusal });
		return grant;
	},
	recordDocument: async ({ locals, params, request }) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const documentId = String((await request.formData()).get('documentId') ?? '');
		const refusal = await recordStaffDocument(supabaseServiceClient(), keeper, params.staffMemberId, documentId);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: documentAdded };
	},
	...personLeaveFormActions,
	...absenceFormActions
} satisfies Actions;
