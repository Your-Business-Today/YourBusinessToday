import { validateRecordId } from '$lib/data/isUuid';
import { trimmedText } from '$lib/data/trimmedText';
import { emailTagRefusals, isEmailTagKind, type EmailTagTarget } from '$lib/data/emailTags/emailTagRules';
import type { EmailTagGiven } from './tagEmail';

/** A tag as a form or a tool gives it, before anything is checked. */
export type EmailTagFields = { filedEmailId: unknown; recordKind: unknown; recordId: unknown; isAttachment: boolean };

/** The tag checked against what its columns hold, or the sentence that says which field does not fit. */
export function validateEmailTag(organisationId: string, fields: EmailTagFields): EmailTagGiven | string {
	const filedEmailId = trimmedText(fields.filedEmailId);
	const emailRefusal = validateRecordId('filedEmailId', filedEmailId);
	if (emailRefusal !== null) return emailRefusal;
	const target = validateEmailTagTarget(fields);
	if (typeof target === 'string') return target;
	return { organisationId, filedEmailId, target, isAttachment: fields.isAttachment };
}

/** The thing a tag points at, as a form or a tool names it, checked; or the sentence that says which field does not fit. */
export function validateEmailTagTarget(fields: Pick<EmailTagFields, 'recordKind' | 'recordId'>): EmailTagTarget | string {
	const kind = trimmedText(fields.recordKind);
	if (!isEmailTagKind(kind)) return emailTagRefusals.kind;
	const id = trimmedText(fields.recordId);
	const idRefusal = validateRecordId('recordId', id);
	if (idRefusal !== null) return idRefusal;
	return { kind, id };
}
