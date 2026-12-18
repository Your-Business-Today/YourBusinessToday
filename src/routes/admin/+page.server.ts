import { fail } from '@sveltejs/kit';
import { accountStandingActions } from './accountStandingActions';
import { buildModelActions } from './buildModelActions';
import { deleteUserAccount } from '$lib/server/admin/deleteUserAccount';
import { getAdminUserList } from '$lib/server/admin/getAdminUserList';
import { getBuildModelSettings } from '$lib/server/buildModels/getBuildModelSettings';
import { passwordActions } from './passwordActions';
import { readWaysBackIn } from '$lib/server/secondStepRecoveries/readWaysBackIn';
import { wayBackInActions } from './wayBackInActions';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { findStripeEventsToCheck } from '$lib/server/billing/stripeEventsToCheck';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireAdmin(locals);
	const stripeEventsToCheck = await findStripeEventsToCheck(supabaseServiceClient());
	return {
		users: await getAdminUserList(locals.supabase),
		buildModels: await getBuildModelSettings(locals.supabase),
		waysBackIn: await readWaysBackIn(locals.supabase),
		stripePaymentsToCheck: stripeEventsToCheck.length
	};
};

export const actions: Actions = {
	...passwordActions,
	...buildModelActions,
	...wayBackInActions,
	...accountStandingActions,
	deleteUser: async ({ locals, request }) => {
		await requireAdmin(locals);
		const formData = await request.formData();
		const targetEmail = String(formData.get('targetEmail') ?? '');
		if (targetEmail === '') return fail(400, { message: 'A user is required.' });
		try {
			await deleteUserAccount(locals.supabase, targetEmail);
		} catch {
			return fail(400, {
				message: `${targetEmail} could not be deleted — admin accounts and accounts that own team data are protected.`
			});
		}
		return { message: `${targetEmail} has been deleted.` };
	}
};
