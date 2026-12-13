import { fail } from '@sveltejs/kit';
import { confirmWayBackIn } from '$lib/server/secondStepRecoveries/confirmWayBackIn';
import { validateRecordId } from '$lib/data/isUuid';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { requireUser } from '$lib/server/auth/requireUser';
import type { Actions } from './$types';

const badRequest = 400;

export const wayBackInActions: Actions = {
	confirmWayBackIn: async ({ locals, request }) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const formData = await request.formData();
		const wayBackInId = String(formData.get('wayBackInId') ?? '');
		const refusal = validateRecordId('way back in', wayBackInId);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		const confirmer = { accountId: administrator.id, email: administrator.email ?? '' };
		return { message: await confirmWayBackIn(confirmer, wayBackInId) };
	}
};
