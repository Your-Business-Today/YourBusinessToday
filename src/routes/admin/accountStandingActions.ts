import { fail } from '@sveltejs/kit';
import { findAccountStanding } from '$lib/server/admin/findAccountStanding';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { setAccountRestrictionFor, setStaffAccessFor } from '$lib/server/admin/setAccountStanding';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions } from './$types';

const badRequest = 400;
const noSuchAccount = 'No account has that email address.';

export const accountStandingActions: Actions = {
	setRestriction: async ({ locals, request }) => {
		await requireAdmin(locals);
		const formData = await request.formData();
		const targetEmail = String(formData.get('targetEmail') ?? '');
		const shouldRestrict = String(formData.get('shouldRestrict')) === 'true';
		if (targetEmail === '') return fail(badRequest, { message: 'A user is required.' });
		const supabase = supabaseServiceClient();
		const account = await findAccountStanding(supabase, targetEmail);
		if (account === null) return fail(badRequest, { message: noSuchAccount });
		await setAccountRestrictionFor(supabase, account.id, shouldRestrict);
		const restrictionState = shouldRestrict ? 'restricted' : 'unrestricted';
		return { message: `${targetEmail} is now ${restrictionState}.` };
	},
	setStaff: async ({ locals, request }) => {
		await requireAdmin(locals);
		const formData = await request.formData();
		const targetEmail = String(formData.get('targetEmail') ?? '');
		const shouldBeStaff = String(formData.get('shouldBeStaff')) === 'true';
		if (targetEmail === '') return fail(badRequest, { message: 'A user is required.' });
		const supabase = supabaseServiceClient();
		const account = await findAccountStanding(supabase, targetEmail);
		if (account === null) return fail(badRequest, { message: noSuchAccount });
		await setStaffAccessFor(supabase, account.id, shouldBeStaff);
		const staffState = shouldBeStaff ? 'now staff' : 'no longer staff';
		return { message: `${targetEmail} is ${staffState}.` };
	}
};
