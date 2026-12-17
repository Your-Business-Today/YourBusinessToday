import { fail } from '@sveltejs/kit';
import { ukToday } from '$lib/data/ukClock';
import { leadRefusalFields } from '$lib/data/leadNo/leadNoRules';
import { describeCertificateSent } from '$lib/data/leadNo/leadNoWords';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { getClient } from '$lib/server/clients/getClient';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { recordLeadRefusal } from '$lib/server/leadNo/recordLeadRefusal';
import { deleteLeadData } from '$lib/server/leadNo/deleteLeadData';
import type { Actions } from './$types';

const badRequest = 400;
const notFound = 404;
const conflict = 409;

/** Records a No the lead told us, and a person's press of Delete, through the same doors as record_lead_no and delete_lead_data. */
export const leadNoActions: Actions = {
	recordLeadNo: async ({ locals, params, request }) => {
		const user = await requireStaff(locals);
		const form = await request.formData();
		const refusal = { toldOn: String(form.get(leadRefusalFields.toldOn) ?? ''), howTold: String(form.get(leadRefusalFields.howTold) ?? '') };
		const order = { clientId: params.clientId, refusal, recordedBy: user.id, today: ukToday() };
		const refused = await recordLeadRefusal(supabaseServiceClient(), order);
		if (refused !== null) return fail(badRequest, { message: refused });
		return { message: 'Their No is recorded.' };
	},
	deleteLeadData: async ({ locals, params }) => {
		const user = await requireStaff(locals);
		const lead = await getClient(locals.supabase, params.clientId);
		if (lead === null) return fail(notFound, { message: 'That company could not be found.' });
		const answer = await deleteLeadData(supabaseServiceClient(), { lead, deletedBy: user.id, today: ukToday() });
		if ('refusal' in answer) return fail(conflict, { message: answer.refusal });
		const { certificateSent } = answer.deletion;
		return { message: `Deleted. ${describeCertificateSent(certificateSent)}` };
	}
};
