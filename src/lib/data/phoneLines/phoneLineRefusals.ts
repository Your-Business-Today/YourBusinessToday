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
	isRungFirstNotYesOrNo: 'Whether their phone rings first must be true or false.',
	putThroughNotKnown: 'The put-through person must be one read from the line.',
	teamNotAWord: `The team must be a lower-case word such as accounts, at most ${phoneLineLimits.longestTeam} characters.`,
	numberOnAnotherLine: 'That number is already held on another line.',
	lineNotHeld: 'No phone line is held with that line code.',
	ringSecondsOutOfRange: `The ring time must be a whole number of seconds from ${phoneLineLimits.shortestRingSeconds} to ${phoneLineLimits.longestRingSeconds}, or left empty for the agent to answer straight away.`,
	timeNotATime: 'Opening and closing times must be times of day such as 08:00.',
	closesBeforeOpening: 'The office must close after it opens.',
	missedCallGreetingMissing: 'Say how the agent opens a call the team missed.',
	missedCallGreetingTooLong: `The missed-call greeting can be at most ${phoneLineLimits.longestMissedCallGreeting} characters.`,
	voiceAgentIdNotAnId: `The voice agent's ids must be letters, digits, hyphens or underscores, at most ${phoneLineLimits.longestVoiceAgentId} characters.`,
	ringingNeedsTheAgent: "A line can only ring the team first once the voice agent's number and assistant ids are held, so a missed call has somewhere to go."
} as const;
