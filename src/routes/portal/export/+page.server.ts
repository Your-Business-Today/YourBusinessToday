import { fail } from '@sveltejs/kit';
import { grantClientExportUpload, recordClientExportUpload } from '$lib/server/portal/leadView/clientExportUpload';
import { readClientExports } from '$lib/server/portal/leadView/readClientExports';
import { requireLinkedPortalVisitor } from '$lib/server/portal/requireLinkedPortalVisitor';
import { requirePortalVisitor } from '$lib/server/portal/requirePortalVisitor';
import { requireUser } from '$lib/server/auth/requireUser';
import { validateRecordId } from '$lib/data/isUuid';
import type { Actions, PageServerLoad } from './$types';

const badRequest = 400;

export const load: PageServerLoad = async (page) => {
	const visitor = await requireLinkedPortalVisitor(page);
	const exports = await readClientExports(visitor.clientId);
	return { visitor, exports };
};

async function senderOf(locals: App.Locals) {
	const user = await requireUser(locals);
	const visitor = await requirePortalVisitor(locals);
	return { clientId: visitor.clientId, accountId: user.id };
}

export const actions: Actions = {
	grantExport: async ({ locals, request }) => {
		const sender = await senderOf(locals);
		const form = await request.formData();
		const described = { filename: String(form.get('filename') ?? ''), mimeType: String(form.get('mimeType') ?? ''), byteCount: Number(form.get('byteCount')) };
		const grant = await grantClientExportUpload(sender, described);
		if ('refusal' in grant) return fail(badRequest, { message: grant.refusal });
		return grant;
	},
	recordExport: async ({ locals, request }) => {
		const sender = await senderOf(locals);
		const form = await request.formData();
		const fileId = String(form.get('fileId') ?? '');
		const idRefusal = validateRecordId('fileId', fileId);
		if (idRefusal !== null) return fail(badRequest, { message: idRefusal });
		const refusal = await recordClientExportUpload(sender, fileId);
		if (refusal !== null) return fail(badRequest, { message: refusal.refusal });
		return { message: 'Sent.' };
	}
};
