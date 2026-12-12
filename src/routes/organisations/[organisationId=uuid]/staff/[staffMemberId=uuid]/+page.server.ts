import { error, fail } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { readStaffRecord } from '$lib/server/staff/readStaffRecord';
import { unlinkedLogins } from '$lib/server/staff/unlinkedLogins';
import { changeStaffRecord } from '$lib/server/staff/changeStaffRecord';
import { grantStaffDocument } from '$lib/server/staff/grantStaffDocument';
import { recordStaffDocument } from '$lib/server/staff/recordStaffDocument';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { documentAdded, recordSaved } from '$lib/components/staff/staffWords';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const staffModule = 'staff';
const badRequest = 400;
const notFound = 404;

async function keeperOf(locals: App.Locals, organisationId: string) {
	const { organisation, user } = await requireOrganisationModule(locals, organisationId, staffModule);
	return { organisationId: organisation.id, accountId: user.id };
}

export const load: PageServerLoad = async ({ locals, params }) => {
	const supabase = supabaseServiceClient();
	const keeper = await keeperOf(locals, params.organisationId);
	const record = await readStaffRecord(supabase, keeper, params.staffMemberId);
	if (record === null) error(notFound, staffRecordRefusals.noSuchPerson);
	const { member, documents, history, register } = record;
	const isDirector = register.isDirector;
	const logins = isDirector ? await unlinkedLogins(supabase, keeper.organisationId, register.register) : [];
	const managers = register.register.filter((candidate) => candidate.id !== member.id);
	return {
		member,
		documents,
		history,
		isDirector,
		logins,
		managers,
		everyone: register.register
	};
};

export const actions = {
	saveRecord: async ({ locals, params, request }) => {
		const keeper = await keeperOf(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		const keeping = await changeStaffRecord(supabaseServiceClient(), keeper, params.staffMemberId, input);
		if (!keeping.isKept) return fail(badRequest, { refusal: keeping.refusal });
		return { message: recordSaved };
	},
	grantDocument: async ({ locals, params, request }) => {
		const keeper = await keeperOf(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		const grant = await grantStaffDocument(supabaseServiceClient(), keeper, params.staffMemberId, input);
		if ('refusal' in grant) return fail(badRequest, { message: grant.refusal });
		return grant;
	},
	recordDocument: async ({ locals, params, request }) => {
		const keeper = await keeperOf(locals, params.organisationId);
		const documentId = String((await request.formData()).get('documentId') ?? '');
		const refusal = await recordStaffDocument(supabaseServiceClient(), keeper, params.staffMemberId, documentId);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: documentAdded };
	}
} satisfies Actions;
