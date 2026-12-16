import { fail, type Action } from '@sveltejs/kit';
import { requireUser } from '$lib/server/auth/requireUser';
import { unfileEmail } from './unfileEmail';
import { validateRecordId } from '$lib/data/isUuid';

const badRequest = 400;
const notFound = 404;

/** The Unfile press on an organisation's customer or supplier page; row level security keeps it to the organisation's own filings. */
export const unfileEmailPress: Action = async ({ locals, request }) => {
	await requireUser(locals);
	const formData = await request.formData();
	const filedEmailId = String(formData.get('filedEmailId') ?? '').trim();
	const idRefusal = validateRecordId('filedEmailId', filedEmailId);
	if (idRefusal !== null) return fail(badRequest, { message: idRefusal });
	const unfiled = await unfileEmail(locals.supabase, filedEmailId);
	if (unfiled === null) return fail(notFound, { message: 'That email was not filed here, or has been taken off already.' });
	return { message: 'Email taken off this record. It is still in Gmail.' };
};
