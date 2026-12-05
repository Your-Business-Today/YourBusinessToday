import { fail, redirect } from '@sveltejs/kit';
import { ensurePersonForOfficer } from './ensurePersonForOfficer';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { validateOfficerIdentity } from '$lib/data/personRules';
import type { StaffFormEvent } from './personFormActions';

const importCompaniesQuery = 'import=companies';

/** A Companies House officer becomes a person on the register, or the person already held is found, and their record opens ready to bring in their companies. */
export const officerFormActions = {
	addOfficer: async ({ locals, request }: StaffFormEvent) => {
		await requireStaff(locals);
		const formData = await request.formData();
		const officerId = String(formData.get('officerId') ?? '').trim();
		const name = String(formData.get('name') ?? '').trim();
		const refusal = validateOfficerIdentity({ officerId, name });
		if (refusal !== null) return fail(400, { message: refusal });
		const personId = await ensurePersonForOfficer(locals.supabase, { officerId, name });
		redirect(303, `/people/${personId}?${importCompaniesQuery}`);
	}
};
