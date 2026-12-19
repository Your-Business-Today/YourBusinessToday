import { filedEmailDirectionLabels } from '$lib/data/filedEmailRules';
import { emailOpenLabel, emailOpenLink } from '$lib/data/companyMail/ybtKeptMailbox';
import type { EmailOnRecord } from '$lib/data/emailTags/emailTagRules';

const noSubject = '(no subject)';

/** How an email came to be on the record: filed against it, tagged to it, or tagged as the email the document was attached to. */
function standingOf(email: EmailOnRecord): string {
	if (email.tagId === null) return `filed here — filed email ${email.id}`;
	if (email.isAttachment) return `this came attached to it — filed email ${email.id}, tag ${email.tagId}`;
	return `tagged here — filed email ${email.id}, tag ${email.tagId}`;
}

function emailLines(email: EmailOnRecord): string[] {
	const how = filedEmailDirectionLabels[email.direction];
	const subject = email.subject === '' ? noSubject : `"${email.subject}"`;
	const heading = `- ${email.sentAt}, ${how}, from ${email.from}: ${subject} — ${standingOf(email)}`;
	return [heading, `    ${email.summary}`, `    ${emailOpenLabel(email)}: ${emailOpenLink(email)}`];
}

/** The emails on a document, a record or a Brain page, the latest first, each with what keeps it there and the link that opens it. */
export function describeEmailsOnRecord(name: string, emails: EmailOnRecord[]): string {
	if (emails.length === 0) return `No email is filed against or tagged to ${name}. Tag one with tag_filed_email.`;
	return [`Emails on ${name}, the latest first:`, ...emails.flatMap(emailLines)].join('\n');
}
