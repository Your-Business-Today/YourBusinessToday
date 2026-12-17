const automaticSubmission = 'auto-submitted';
const humanSubmission = 'no';
const autoReplyMarks = ['x-autoreply', 'x-autorespond', 'x-auto-response-suppress'];
const precedence = 'precedence';
const machinePrecedences = ['auto_reply', 'bulk', 'junk', 'list'];
const outOfOfficeSubject = /^(automatic reply|auto(matic)?[- ]?reply|out of (the )?office|autoreply)\b/i;

function headerOf(headers: Record<string, string>, name: string): string {
	const found = Object.entries(headers).find(([key]) => key.toLowerCase() === name);
	return (found?.[1] ?? '').trim().toLowerCase();
}

/**
 * Whether a received email was sent by a machine, not a person: an out of office, an autoresponder or a list mailing,
 * as its headers (RFC 3834 Auto-Submitted, the vendors' own marks, Precedence) or its subject say.
 */
export function isAutomaticReply(headers: Record<string, string>, subject: string): boolean {
	const submission = headerOf(headers, automaticSubmission);
	const isSubmittedByMachine = submission !== '' && submission !== humanSubmission;
	const markedHeaders = autoReplyMarks.filter((mark) => headerOf(headers, mark) !== '');
	const isMachinePrecedence = machinePrecedences.includes(headerOf(headers, precedence));
	const isOutOfOfficeSubject = outOfOfficeSubject.test(subject.trim());
	return isSubmittedByMachine || markedHeaders.length > 0 || isMachinePrecedence || isOutOfOfficeSubject;
}
