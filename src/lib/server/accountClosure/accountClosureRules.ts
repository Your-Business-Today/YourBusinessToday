import type { ServiceEndEmail } from '$lib/data/serviceEnding/serviceEndConfirmation';
import type { ClosurePerson } from '$lib/data/accountClosure/accountClosureConfirmation';
import { accountClosureLimits as limits, paragraphBreak } from './accountClosureRecord';

type FieldRule = { field: string; value: string; shortest: number; longest: number };

/** Why one confirmation's values do not fit migration 0307's columns, naming the field and its limit, or null when they all fit. */
export function refusalOfClosureValues(closed: ClosurePerson, recipient: ClosurePerson, email: ServiceEndEmail): string | null {
	const rules: FieldRule[] = [
		{ field: 'closed_name', value: closed.name, shortest: 1, longest: limits.longestName },
		{ field: 'closed_email', value: closed.email, shortest: limits.shortestEmail, longest: limits.longestEmail },
		{ field: 'recipient_name', value: recipient.name, shortest: 1, longest: limits.longestName },
		{ field: 'recipient_email', value: recipient.email, shortest: limits.shortestEmail, longest: limits.longestEmail },
		{ field: 'subject', value: email.subject, shortest: 1, longest: limits.longestSubject },
		{ field: 'body', value: email.paragraphs.join(paragraphBreak), shortest: 1, longest: limits.longestBody }
	];
	const broken = rules.find(isOutsideLimits);
	if (broken === undefined) return null;
	return `${broken.field} must be ${broken.shortest} to ${broken.longest} characters.`;
}

function isOutsideLimits(rule: FieldRule): boolean {
	const { value, shortest, longest } = rule;
	return value.length < shortest || value.length > longest;
}
