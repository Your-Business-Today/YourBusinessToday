import { fail } from '@sveltejs/kit';
import { decideLink, describeDecision } from './decideLink';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

async function decideFromForm({ locals, request }: FormEvent, isLinked: boolean) {
	const staff = await requireStaff(locals);
	const form = await request.formData();
	const written: [string, string] = [String(form.get('companyNumber') ?? ''), String(form.get('otherCompanyNumber') ?? '')];
	const pair = await decideLink(locals.supabase, written, isLinked, staff.id);
	if (typeof pair === 'string') return fail(badRequest, { message: pair });
	return { message: describeDecision(pair, isLinked) };
}

/** A firm card's linked companies: Link another picked firm as the same business, or Unlink one that is not. */
export const linkFormActions = {
	linkFirms: async (event: FormEvent) => decideFromForm(event, true),
	unlinkFirms: async (event: FormEvent) => decideFromForm(event, false)
};
