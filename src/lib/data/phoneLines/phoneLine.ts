import type { ClientConfirmationChannel } from './clientConfirmation';
import type { LineReceptionist } from './receptionist/lineReceptionist';

/** The hours someone takes calls passed on by the receptionist, UK time: Monday to Friday and not on bank holidays, unless every day. */
export type CallHours = { from: string; until: string; isEveryDay: boolean };

/** Someone the voice agent may put a caller through to on a line, when it should, the sign-in email whose list their messages reach, and the hours a receptionist may ring them in; null hours leave them messages alone. */
export type PutThroughPerson = {
	id: string;
	name: string;
	number: string;
	whenToUse: string;
	isRungFirst: boolean;
	accountEmail: string | null;
	callHours: CallHours | null;
};

/** A team's own mailbox on a line: a message the agent takes for that team goes there, the line's mailbox copied in. */
export type TeamMailbox = {
	team: string;
	mailbox: string;
};

/** What a line is set up with, as the page and the connector take it. */
export type PhoneLineSetUp = {
	lineCode: string;
	number: string;
	name: string;
	organisationId: string;
	mailbox: string;
	greeting: string;
};

/**
 * How a line rings the team before the voice agent answers. A null ringSeconds keeps the agent answering every call
 * straight away; the office is open Monday to Friday between opensAt and closesAt, UK time, bank holidays closed. A
 * call-out line, such as an emergency line, rings its team at every hour, and texts them each message the agent takes.
 * clientConfirmation says how the caller of a call-out is told their call was taken, and reviewLink where they are asked
 * for a review once it is finished; no review is asked for without one.
 */
export type PhoneLineRinging = {
	ringSeconds: number | null;
	opensAt: string;
	closesAt: string;
	missedCallGreeting: string;
	voiceAgentNumberId: string | null;
	voiceAgentAssistantId: string | null;
	isCallOutLine: boolean;
	clientConfirmation: ClientConfirmationChannel;
	reviewLink: string | null;
};

/** Days a line is closed, first to last inclusive, such as a Christmas shutdown: the voice agent answers every call on them. */
export type PhoneLineClosure = {
	id: string;
	firstDay: string;
	lastDay: string;
	reason: string;
};

/** A client's phone line as YBT holds it, with the company it answers for and who its calls may go to. */
export type PhoneLine = PhoneLineSetUp & {
	id: string;
	ringing: PhoneLineRinging;
	greetingKnownOnAgent: string | null;
	receptionist: LineReceptionist | null;
	companyName: string;
	putThroughPeople: PutThroughPerson[];
	teamMailboxes: TeamMailbox[];
	closures: PhoneLineClosure[];
};
