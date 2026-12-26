import { callHoursWords } from '$lib/data/phoneLines/callHours';
import { clientConfirmationChannelNames } from '$lib/data/phoneLines/clientConfirmation';
import { closureWords, ringingWords } from '$lib/data/phoneLines/callWords';
import { receptionistWords } from '$lib/data/phoneLines/receptionist/receptionistWords';
import type { PhoneLine, PhoneLineClosure, PhoneLineRinging, PutThroughPerson, TeamMailbox } from '$lib/data/phoneLines/phoneLine';

function describePutThrough(person: PutThroughPerson): string {
	const ringsFirst = person.isRungFirst ? ', rings first' : '';
	const messagesTo = person.accountEmail === null ? '' : `, messages to ${person.accountEmail}`;
	const takesCalls = person.callHours === null ? '' : `, rung by the receptionist ${callHoursWords(person.callHours)}`;
	return `  - ${person.name}, ${person.number}${ringsFirst}${takesCalls}${messagesTo} (putThroughId ${person.id}): ${person.whenToUse}`;
}

function describeTeamMailbox(teamMailbox: TeamMailbox): string {
	return `  - ${teamMailbox.team}: ${teamMailbox.mailbox}`;
}

function putThroughLines(people: PutThroughPerson[]): string[] {
	if (people.length === 0) return ['- Puts nobody through: every caller leaves a message.'];
	return ['- Callers may be put through to:', ...people.map(describePutThrough)];
}

function ringingLines(ringing: PhoneLineRinging): string[] {
	const numberId = ringing.voiceAgentNumberId ?? 'not held';
	const assistantId = ringing.voiceAgentAssistantId ?? 'not held';
	return [
		`- Answering: ${ringingWords(ringing)}`,
		`- Missed-call greeting: ${ringing.missedCallGreeting}`,
		`- After a call-out: ${clientConfirmationChannelNames[ringing.clientConfirmation]}`,
		`- Review link: ${ringing.reviewLink ?? 'none, so no review is asked for'}`,
		`- Voice agent ids: number ${numberId}, assistant ${assistantId}`
	];
}

function teamMailboxLines(teamMailboxes: TeamMailbox[]): string[] {
	if (teamMailboxes.length === 0) return [];
	return ['- Team mailboxes, the line mailbox copied in:', ...teamMailboxes.map(describeTeamMailbox)];
}

function closureLines(closures: PhoneLineClosure[]): string[] {
	if (closures.length === 0) return [];
	const describeClosure = (closure: PhoneLineClosure) => `  - ${closureWords(closure)} (closureId ${closure.id})`;
	return ['- Closed, Ellie answering every call:', ...closures.map(describeClosure)];
}

/** One line as the connector tells it: what it is, where its calls go and who callers may be put through to. */
export function describePhoneLine(line: PhoneLine): string {
	return [
		`Line ${line.lineCode}: ${line.name}, ${line.number}`,
		`- Company: ${line.companyName} (organisationId ${line.organisationId})`,
		`- Mailbox: ${line.mailbox}`,
		`- Greeting: ${line.greeting}`,
		`- Greeting the voice agent was last known to hold: ${line.greetingKnownOnAgent ?? 'not read yet'}`,
		`- Receptionist: ${receptionistWords(line.receptionist)}`,
		...ringingLines(line.ringing),
		...closureLines(line.closures),
		...teamMailboxLines(line.teamMailboxes),
		...putThroughLines(line.putThroughPeople)
	].join('\n');
}
