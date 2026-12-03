import { fail } from '@sveltejs/kit';
import { addTextToPerson, grantPersonFile, recordPersonFile } from './addAnythingToPerson';
import { contextKinds } from '$lib/data/prospectContext/contextRules';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { saveHandConnection } from '$lib/server/network/saveHandConnection';
import { validateHandConnection } from '$lib/data/validateHandConnection';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

function fieldOf(form: FormData, field: string): string {
	return String(form.get(field) ?? '');
}

function sentFileIn(form: FormData) {
	const file = { filename: fieldOf(form, 'filename'), mimeType: fieldOf(form, 'mimeType'), byteCount: Number(fieldOf(form, 'byteCount')) };
	return { contextId: fieldOf(form, 'contextId'), file, whatItShows: fieldOf(form, 'text') };
}

/** A person's Add anything box and the connection typed in by hand, on their own page. */
export const personAnythingFormActions = {
	addPersonAnything: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const added = await addTextToPerson(locals.supabase, fieldOf(form, 'personId'), fieldOf(form, 'text'), staff.id);
		if (typeof added === 'string') return fail(badRequest, { message: added });
		return { message: added.kind === contextKinds.link ? 'Link kept. It is never fetched.' : 'Note kept.' };
	},
	grantPersonFile: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const form = await request.formData();
		const grant = await grantPersonFile(locals.supabase, fieldOf(form, 'personId'), sentFileIn(form).file);
		if (typeof grant === 'string') return fail(badRequest, { message: grant });
		return grant;
	},
	recordPersonFile: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const refusal = await recordPersonFile(locals.supabase, fieldOf(form, 'personId'), sentFileIn(form), staff.id);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: 'Kept among their screenshots.' };
	},
	addPersonConnection: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const connection = validateHandConnection(Object.fromEntries(form));
		if (typeof connection === 'string') return fail(badRequest, { message: connection });
		const refusal = await saveHandConnection(locals.supabase, connection, staff.id);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: 'Connection saved.' };
	}
};
