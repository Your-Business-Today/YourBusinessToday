import { fail } from '@sveltejs/kit';
import { draftApproach } from '$lib/server/approaches/draftApproach';
import { getPickedProspect, recordEmailFinding } from './pickedProspectWriter';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { normaliseCompanyNumber } from '$lib/data/prospectRules';
import { readApproachWording } from '$lib/server/approaches/validateApproachDraft';
import { readEmailFinding } from './validateEmailFinding';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;
const emailNeeded = 'email is needed: give the business address the firm publishes on its own pages. Nothing was kept.';

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

function fieldOf(form: FormData, field: string): string {
	return String(form.get(field) ?? '').trim();
}

/** The picked list's row forms, on any page that lists the picked firms: write a firm's approach, or add its email. */
export const pickedProspectFormActions = {
	draftPickedApproach: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const wording = readApproachWording(fieldOf(form, 'companyNumber'), fieldOf(form, 'subject'), fieldOf(form, 'body'));
		if (typeof wording === 'string') return fail(badRequest, { message: wording });
		const drafted = await draftApproach(locals.supabase, wording, staff.id);
		if (typeof drafted === 'string') return fail(badRequest, { message: drafted });
		return { message: `Drafted to ${drafted.toEmail}, in the open batch on Approaches. Nothing is sent until the batch is approved.` };
	},
	addPickedEmail: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const email = fieldOf(form, 'email');
		if (email === '') return fail(badRequest, { message: emailNeeded });
		const finding = readEmailFinding(email, fieldOf(form, 'sourceUrl'));
		if (typeof finding === 'string') return fail(badRequest, { message: finding });
		const companyNumber = normaliseCompanyNumber(fieldOf(form, 'companyNumber'));
		const picked = await getPickedProspect(locals.supabase, companyNumber);
		if (picked === null) return fail(badRequest, { message: noSuchPickedFirm });
		await recordEmailFinding(locals.supabase, companyNumber, finding, staff.id);
		return { message: `Kept ${finding.email} for ${companyNumber}: it can be drafted for now.` };
	}
};
