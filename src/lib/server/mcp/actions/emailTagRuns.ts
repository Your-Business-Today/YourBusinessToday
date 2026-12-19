import { validateRecordId } from '$lib/data/isUuid';
import { emailTagKindLabels, emailTagRefusals } from '$lib/data/emailTags/emailTagRules';
import { findTagTargetName } from '$lib/server/emailTags/emailTagHomes';
import { readEmailsOnRecord } from '$lib/server/emailTags/readEmailsOnRecord';
import { tagEmail } from '$lib/server/emailTags/tagEmail';
import { untagEmail } from '$lib/server/emailTags/untagEmail';
import { validateEmailTag, validateEmailTagTarget } from '$lib/server/emailTags/validateEmailTag';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { describeEmailsOnRecord } from './describeEmailsOnRecord';
import { readOptionalFlag, readText } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

type Input = Record<string, unknown>;

const attachmentRefusal = 'isAttachment is true or false.';

/** Tags an organisation's filed email to one of its own things, as the Tag here press does. */
export async function tagTheEmail(caller: McpCaller, input: Input): Promise<string> {
	const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return noSuchOrganisation;
	const isAttachment = readOptionalFlag(input, 'isAttachment');
	if (isAttachment === null) return attachmentRefusal;
	const tag = validateEmailTag(organisation.id, { filedEmailId: input.filedEmailId, recordKind: input.recordKind, recordId: input.recordId, isAttachment });
	if (typeof tag === 'string') return tag;
	const tagging = await tagEmail(caller.supabase, tag, caller.accountId);
	if ('refusal' in tagging) return tagging.refusal;
	const { target } = tag;
	const line = `"${tagging.subject}" to ${emailTagKindLabels[target.kind]} ${tagging.targetName} — tag ${tagging.tagId}`;
	if (tagging.isAlreadyTagged) return `Already tagged, so nothing changed: ${line}`;
	return `Tagged ${line}`;
}

/** Takes a tag off its email, as the Take off tag press does. */
export async function untagTheEmail(caller: McpCaller, input: Input): Promise<string> {
	const tagId = readText(input, 'tagId');
	const idRefusal = validateRecordId('tagId', tagId);
	if (idRefusal !== null) return idRefusal;
	const isTakenOff = await untagEmail(caller.supabase, tagId);
	if (!isTakenOff) return emailTagRefusals.noSuchTag;
	return 'Tag taken off. The email is still filed where it was.';
}

/** The emails filed against or tagged to one of an organisation's things, in words for the Claude that asked. */
export async function listTheEmails(caller: McpCaller, input: Input): Promise<string> {
	const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return noSuchOrganisation;
	const target = validateEmailTagTarget({ recordKind: input.recordKind, recordId: input.recordId });
	if (typeof target === 'string') return target;
	const targetName = await findTagTargetName(caller.supabase, organisation.id, target);
	if (targetName === null) return emailTagRefusals.noSuchTarget;
	return describeEmailsOnRecord(targetName, await readEmailsOnRecord(caller.supabase, target));
}
