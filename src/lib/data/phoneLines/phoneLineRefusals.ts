import { phoneLineLimits } from './phoneLineLimits';

export const phoneLineRefusals = {
	lineCodeNotACode: `The line code must be letters, digits or hyphens, at most ${phoneLineLimits.longestLineCode} characters.`,
	numberNotInternational: 'The number must be in international form, such as +447700900123.',
	nameMissing: 'Give the line a name.',
	nameTooLong: `A name can be at most ${phoneLineLimits.longestName} characters.`,
	companyMissing: 'Choose the company the line answers for.',
	companyNotKnown: 'The company must be one of the organisations YBT holds.',
	mailboxNotAnAddress: `The mailbox must be an email address, at most ${phoneLineLimits.longestMailbox} characters.`,
	greetingMissing: 'Say how the line is answered.',
	greetingTooLong: `The greeting can be at most ${phoneLineLimits.longestGreeting} characters.`,
	whenToUseMissing: 'Say when callers are put through to them.',
	whenToUseTooLong: `When to put callers through can be at most ${phoneLineLimits.longestWhenToUse} characters.`,
	putThroughNotKnown: 'The put-through person must be one read from the line.',
	teamNotAWord: `The team must be a lower-case word such as accounts, at most ${phoneLineLimits.longestTeam} characters.`,
	numberOnAnotherLine: 'That number is already held on another line.',
	lineNotHeld: 'No phone line is held with that line code.'
} as const;
