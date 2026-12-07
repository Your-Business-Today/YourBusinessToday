import { fail } from '@sveltejs/kit';
import { changeApproachAddress } from './changeApproachAddress';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

/** The Pipeline's Change address form: the email waiting to go to a firm goes to the address typed instead. */
export const addressFormActions = {
	changeAddress: async ({ locals, request }: Pick<RequestEvent, 'locals' | 'request'>) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const companyNumber = normaliseCompanyNumber(String(form.get('companyNumber') ?? ''));
		const notANumber = validateCompanyNumber(companyNumber);
		if (notANumber !== null) return fail(badRequest, { message: notANumber });
		const speaker = { accountId: staff.id, postedVia: postedViaChannels.site };
		const changed = await changeApproachAddress(locals.supabase, companyNumber, String(form.get('address') ?? ''), speaker);
		if (typeof changed === 'string') return fail(badRequest, { message: changed });
		return { message: changed.said };
	}
};
