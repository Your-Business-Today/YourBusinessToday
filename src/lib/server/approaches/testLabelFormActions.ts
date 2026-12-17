import { fail } from '@sveltejs/kit';
import { labelApproachTest } from './labelApproachTest';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { validateApproachTestLabel } from '$lib/data/approaches/approachTestLabel';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

/** The Pipeline card's Test round form: the firm's email is given the round and version it belongs to. */
export const testLabelFormActions = {
	labelTest: async ({ locals, request }: Pick<RequestEvent, 'locals' | 'request'>) => {
		await requireStaff(locals);
		const form = await request.formData();
		const companyNumber = normaliseCompanyNumber(String(form.get('companyNumber') ?? ''));
		const notANumber = validateCompanyNumber(companyNumber);
		if (notANumber !== null) return fail(badRequest, { message: notANumber });
		const label = validateApproachTestLabel(String(form.get('round') ?? ''), String(form.get('version') ?? ''));
		if (typeof label === 'string') return fail(badRequest, { message: label });
		const labelled = await labelApproachTest(locals.supabase, companyNumber, label);
		if (typeof labelled === 'string') return fail(badRequest, { message: labelled });
		return { message: labelled.said };
	}
};
