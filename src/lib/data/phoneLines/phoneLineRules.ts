import type { PhoneLineSetUp } from './phoneLine';
import { phoneLineFields, phoneLineLimits, phoneLinePatterns } from './phoneLineLimits';
import { phoneLineRefusals } from './phoneLineRefusals';

export { phoneLineFields, phoneLineLimits } from './phoneLineLimits';

/** A field's words with the spaces round them taken off; nothing else is changed. */
export function givenText(given: Record<string, string>, field: string): string {
	return (given[field] ?? '').trim();
}

const answersMeaningYes = ['on', 'true'];
const answersMeaningNo = ['', 'false'];

/** A tick box or a true or false answer as yes or no; left out is no, anything else null. */
export function yesOrNoOf(answer: string): boolean | null {
	if (answersMeaningYes.includes(answer)) return true;
	return answersMeaningNo.includes(answer) ? false : null;
}

export function lineCodeRefusal(lineCode: string): string | null {
	const fits = lineCode.length <= phoneLineLimits.longestLineCode && phoneLinePatterns.lineCode.test(lineCode);
	return fits ? null : phoneLineRefusals.lineCodeNotACode;
}

export function numberRefusal(number: string): string | null {
	return phoneLinePatterns.internationalNumber.test(number) ? null : phoneLineRefusals.numberNotInternational;
}

export function nameRefusal(name: string): string | null {
	if (name === '') return phoneLineRefusals.nameMissing;
	return name.length > phoneLineLimits.longestName ? phoneLineRefusals.nameTooLong : null;
}

export function mailboxRefusal(mailbox: string): string | null {
	const fits = mailbox.length <= phoneLineLimits.longestMailbox && phoneLinePatterns.mailbox.test(mailbox);
	return fits ? null : phoneLineRefusals.mailboxNotAnAddress;
}

function greetingRefusal(greeting: string): string | null {
	if (greeting === '') return phoneLineRefusals.greetingMissing;
	return greeting.length > phoneLineLimits.longestGreeting ? phoneLineRefusals.greetingTooLong : null;
}

function companyRefusal(organisationId: string): string | null {
	return phoneLinePatterns.uuid.test(organisationId) ? null : phoneLineRefusals.companyMissing;
}

/** The line checked against its columns, or the sentence saying which part does not fit. Nothing is cut to fit. */
export function validatePhoneLine(given: Record<string, string>): PhoneLineSetUp | string {
	const line = {
		lineCode: givenText(given, phoneLineFields.lineCode),
		number: givenText(given, phoneLineFields.number),
		name: givenText(given, phoneLineFields.name),
		organisationId: givenText(given, phoneLineFields.organisationId),
		mailbox: givenText(given, phoneLineFields.mailbox),
		greeting: givenText(given, phoneLineFields.greeting)
	};
	const refusals = [
		lineCodeRefusal(line.lineCode),
		numberRefusal(line.number),
		nameRefusal(line.name),
		companyRefusal(line.organisationId),
		mailboxRefusal(line.mailbox),
		greetingRefusal(line.greeting)
	];
	return refusals.find((refusal) => refusal !== null) ?? line;
}
