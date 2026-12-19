import { fail, type Action } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { requireUser } from '$lib/server/auth/requireUser';
import { validateRecordId } from '$lib/data/isUuid';
import { emailTagRefusals } from '$lib/data/emailTags/emailTagRules';
import { tagEmail } from './tagEmail';
import { untagEmail } from './untagEmail';
import { validateEmailTag } from './validateEmailTag';

const badRequest = 400;
const notFound = 404;

/** The Tag email press on an organisation's document, Brain page, customer or supplier page: the same command tag_filed_email runs. */
export const tagEmailPress: Action = async ({ locals, params, request }) => {
	const { user, organisation } = await requireOrganisationAccess(locals, params.organisationId ?? '');
	const formData = await request.formData();
	const fields = { filedEmailId: formData.get('filedEmailId'), recordKind: formData.get('recordKind'), recordId: formData.get('recordId'), isAttachment: false };
	const tag = validateEmailTag(organisation.id, fields);
	if (typeof tag === 'string') return fail(badRequest, { message: tag });
	const tagging = await tagEmail(locals.supabase, tag, user.id);
	if ('refusal' in tagging) return fail(badRequest, { message: tagging.refusal });
	return { message: 'Email tagged here.' };
};

/** The Take off tag press beside a tagged email: the same command untag_filed_email runs. */
export const untagEmailPress: Action = async ({ locals, request }) => {
	await requireUser(locals);
	const formData = await request.formData();
	const tagId = String(formData.get('tagId') ?? '').trim();
	const idRefusal = validateRecordId('tagId', tagId);
	if (idRefusal !== null) return fail(badRequest, { message: idRefusal });
	const isTakenOff = await untagEmail(locals.supabase, tagId);
	if (!isTakenOff) return fail(notFound, { message: emailTagRefusals.noSuchTag });
	return { message: 'Tag taken off. The email is still filed where it was.' };
};
