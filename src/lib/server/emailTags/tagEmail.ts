import type { SupabaseClient } from '@supabase/supabase-js';
import { emailTagHomes, findTagTargetName } from './emailTagHomes';
import { emailTagKinds, emailTagRefusals, type EmailTagTarget } from '$lib/data/emailTags/emailTagRules';

const uniqueViolation = '23505';

/** A tag to keep: the organisation's filed email, the thing it bears on, and whether that thing is the email's own attachment. */
export type EmailTagGiven = { organisationId: string; filedEmailId: string; target: EmailTagTarget; isAttachment: boolean };

/** The tag as kept, with the email's subject and the name of what it is tagged to; or why nothing was kept. */
export type EmailTagging = { tagId: string; subject: string; targetName: string; isAlreadyTagged: boolean } | { refusal: string };

/** Tags an organisation's filed email to one of its own documents, records or Brain pages; tagging it again keeps the tag already there. */
export async function tagEmail(supabase: SupabaseClient, tag: EmailTagGiven, taggedByAccountId: string): Promise<EmailTagging> {
	const { target } = tag;
	const isMisplacedAttachment = tag.isAttachment && target.kind !== emailTagKinds.document;
	if (isMisplacedAttachment) return { refusal: emailTagRefusals.attachmentIsADocument };
	const [subject, targetName] = await Promise.all([
		findFiledEmailSubject(supabase, tag),
		findTagTargetName(supabase, tag.organisationId, target)
	]);
	if (subject === null) return { refusal: emailTagRefusals.noSuchEmail };
	if (targetName === null) return { refusal: emailTagRefusals.noSuchTarget };
	const kept = await keepTag(supabase, tag, taggedByAccountId);
	return { ...kept, subject, targetName };
}

async function findFiledEmailSubject(supabase: SupabaseClient, tag: EmailTagGiven): Promise<string | null> {
	const { data, error } = await supabase
		.from('filed_emails')
		.select('subject')
		.eq('id', tag.filedEmailId)
		.eq('organisation_id', tag.organisationId)
		.maybeSingle();
	if (error) throw error;
	const email = data as { subject: string } | null;
	return email?.subject ?? null;
}

async function keepTag(supabase: SupabaseClient, tag: EmailTagGiven, taggedByAccountId: string): Promise<{ tagId: string; isAlreadyTagged: boolean }> {
	const { target } = tag;
	const { tagColumn } = emailTagHomes[target.kind];
	const row = {
		organisation_id: tag.organisationId,
		filed_email_id: tag.filedEmailId,
		[tagColumn]: target.id,
		is_attachment: tag.isAttachment,
		tagged_by_account_id: taggedByAccountId
	};
	const { data, error } = await supabase.from('filed_email_tags').insert(row).select('id').single();
	if (error?.code === uniqueViolation) return { tagId: await findTagKeptAlready(supabase, tag), isAlreadyTagged: true };
	if (error) throw error;
	return { tagId: data.id as string, isAlreadyTagged: false };
}

async function findTagKeptAlready(supabase: SupabaseClient, tag: EmailTagGiven): Promise<string> {
	const { target } = tag;
	const { tagColumn } = emailTagHomes[target.kind];
	const { data, error } = await supabase
		.from('filed_email_tags')
		.select('id')
		.eq('filed_email_id', tag.filedEmailId)
		.eq(tagColumn, target.id)
		.single();
	if (error) throw error;
	return data.id as string;
}
