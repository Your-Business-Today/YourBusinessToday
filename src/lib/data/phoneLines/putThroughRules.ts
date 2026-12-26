import { validateCallHours } from './callHoursRules';
import type { CallHours } from './phoneLine';
import { phoneLineFields, phoneLineLimits, phoneLinePatterns } from './phoneLineLimits';
import { phoneLineRefusals } from './phoneLineRefusals';
import { givenText, lineCodeRefusal, mailboxRefusal, nameRefusal, numberRefusal, yesOrNoOf } from './phoneLineRules';

/** Someone to put callers through to on a line; putThroughId is null when they are being added. */
export type PutThroughGiven = {
	lineCode: string;
	putThroughId: string | null;
	name: string;
	number: string;
	whenToUse: string;
	isRungFirst: boolean;
	accountEmail: string | null;
	callHours: CallHours | null;
};

export type TeamMailboxGiven = {
	lineCode: string;
	team: string;
	mailbox: string | null;
};

function whenToUseRefusal(whenToUse: string): string | null {
	if (whenToUse === '') return phoneLineRefusals.whenToUseMissing;
	return whenToUse.length > phoneLineLimits.longestWhenToUse ? phoneLineRefusals.whenToUseTooLong : null;
}

function putThroughIdRefusal(putThroughId: string): string | null {
	if (putThroughId === '') return null;
	return phoneLinePatterns.uuid.test(putThroughId) ? null : phoneLineRefusals.putThroughNotKnown;
}

function accountEmailRefusal(accountEmail: string): string | null {
	const isGiven = accountEmail !== '';
	const isRefused = isGiven && mailboxRefusal(accountEmail) !== null;
	return isRefused ? phoneLineRefusals.accountEmailNotAnAddress : null;
}

function teamRefusal(team: string): string | null {
	const fits = team.length <= phoneLineLimits.longestTeam && phoneLinePatterns.team.test(team);
	return fits ? null : phoneLineRefusals.teamNotAWord;
}

/** The put-through person checked against their columns, or the sentence saying what does not fit. */
export function validatePutThroughPerson(given: Record<string, string>): PutThroughGiven | string {
	const putThroughId = givenText(given, phoneLineFields.putThroughId);
	const isRungFirst = yesOrNoOf(givenText(given, phoneLineFields.isRungFirst));
	if (isRungFirst === null) return phoneLineRefusals.isRungFirstNotYesOrNo;
	const callHours = validateCallHours(given);
	if (typeof callHours === 'string') return callHours;
	const accountEmail = givenText(given, phoneLineFields.accountEmail).toLowerCase();
	const person = {
		lineCode: givenText(given, phoneLineFields.lineCode),
		name: givenText(given, phoneLineFields.name),
		number: givenText(given, phoneLineFields.number),
		whenToUse: givenText(given, phoneLineFields.whenToUse)
	};
	const refusals = [
		lineCodeRefusal(person.lineCode),
		putThroughIdRefusal(putThroughId),
		nameRefusal(person.name),
		numberRefusal(person.number),
		whenToUseRefusal(person.whenToUse),
		accountEmailRefusal(accountEmail)
	];
	const refusal = refusals.find((sentence) => sentence !== null);
	if (refusal) return refusal;
	return { ...person, isRungFirst, callHours, accountEmail: accountEmail === '' ? null : accountEmail, putThroughId: putThroughId === '' ? null : putThroughId };
}

/** A team mailbox checked against its columns; a mailbox left out takes the team's own mailbox off the line. */
export function validateTeamMailbox(given: Record<string, string>): TeamMailboxGiven | string {
	const lineCode = givenText(given, phoneLineFields.lineCode);
	const team = givenText(given, phoneLineFields.team);
	const mailbox = givenText(given, phoneLineFields.mailbox);
	const mailboxProblem = mailbox === '' ? null : mailboxRefusal(mailbox);
	const refusal = [lineCodeRefusal(lineCode), teamRefusal(team), mailboxProblem].find((sentence) => sentence !== null);
	if (refusal) return refusal;
	return { lineCode, team, mailbox: mailbox === '' ? null : mailbox };
}

/** The id of a put-through person to take off a line, or null when what was given is not one. */
export function putThroughIdOf(given: Record<string, string>): string | null {
	const putThroughId = givenText(given, phoneLineFields.putThroughId);
	return phoneLinePatterns.uuid.test(putThroughId) ? putThroughId : null;
}
