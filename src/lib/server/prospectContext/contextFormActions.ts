import { fail } from '@sveltejs/kit';
import { addFirmText, grantFirmFile, recordFirmFile } from './addFirmContext';
import { contextKinds, type ContextFileGiven } from '$lib/data/prospectContext/contextRules';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

function fieldOf(form: FormData, field: string): string {
	return String(form.get(field) ?? '');
}

function fileGivenIn(form: FormData): ContextFileGiven {
	return { filename: fieldOf(form, 'filename'), mimeType: fieldOf(form, 'mimeType'), byteCount: Number(fieldOf(form, 'byteCount')) };
}

/** The Add anything box on a firm: a link or note kept at once, and a file sent through a signed link then recorded. */
export const contextFormActions = {
	addContext: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const added = await addFirmText(locals.supabase, fieldOf(form, 'companyNumber'), fieldOf(form, 'text'), staff.id);
		if (typeof added === 'string') return fail(badRequest, { message: added });
		return { message: added.kind === contextKinds.link ? 'Link kept. It is never fetched.' : 'Note kept.' };
	},
	grantContext: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const form = await request.formData();
		const grant = await grantFirmFile(locals.supabase, fieldOf(form, 'companyNumber'), fileGivenIn(form));
		if (typeof grant === 'string') return fail(badRequest, { message: grant });
		return grant;
	},
	recordContext: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const sent = { contextId: fieldOf(form, 'contextId'), file: fileGivenIn(form), whatItShows: fieldOf(form, 'text') };
		const refusal = await recordFirmFile(locals.supabase, fieldOf(form, 'companyNumber'), sent, staff.id);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: 'File kept.' };
	}
};
