import { validateRecordId } from '$lib/data/isUuid';
import { trimmedText } from '$lib/data/trimmedText';
import { emailTagRefusals, isEmailTagKind } from '$lib/data/emailTags/emailTagRules';
import type { EmailTagGiven } from './tagEmail';

/** A tag as a form or a tool gives it, before anything is checked. */
export type EmailTagFields = { filedEmailId: unknown; kind: unknown; id: unknown; isAttachment: boolean };

/** The tag checked against what its columns hold, or the sentence that says which field does not fit. */
export function validateEmailTag(organisationId: string, fields: EmailTagFields): EmailTagGiven | string {
	const filedEmailId = trimmedText(fields.filedEmailId);
	const emailRefusal = validateRecordId('filedEmailId', filedEmailId);
	if (emailRefusal !== null) return emailRefusal;
	const kind = trimmedText(fields.kind);
	if (!isEmailTagKind(kind)) return emailTagRefusals.kind;
	const id = trimmedText(fields.id);
	const idRefusal = validateRecordId('id', id);
	if (idRefusal !== null) return idRefusal;
	return { organisationId, filedEmailId, target: { kind, id }, isAttachment: fields.isAttachment };
}
