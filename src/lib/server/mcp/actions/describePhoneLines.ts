import type { PhoneLine, PutThroughPerson, TeamMailbox } from '$lib/data/phoneLines/phoneLine';

function describePutThrough(person: PutThroughPerson): string {
	return `  - ${person.name}, ${person.number} (putThroughId ${person.id}): ${person.whenToUse}`;
}

function describeTeamMailbox(teamMailbox: TeamMailbox): string {
	return `  - ${teamMailbox.team}: ${teamMailbox.mailbox}`;
}

function putThroughLines(people: PutThroughPerson[]): string[] {
	if (people.length === 0) return ['- Puts nobody through: every caller leaves a message.'];
	return ['- Callers may be put through to:', ...people.map(describePutThrough)];
}

function teamMailboxLines(teamMailboxes: TeamMailbox[]): string[] {
	if (teamMailboxes.length === 0) return [];
	return ['- Team mailboxes, the line mailbox copied in:', ...teamMailboxes.map(describeTeamMailbox)];
}

/** One line as the connector tells it: what it is, where its calls go and who callers may be put through to. */
export function describePhoneLine(line: PhoneLine): string {
	return [
		`Line ${line.lineCode}: ${line.name}, ${line.number}`,
		`- Company: ${line.companyName} (organisationId ${line.organisationId})`,
		`- Mailbox: ${line.mailbox}`,
		`- Greeting: ${line.greeting}`,
		...teamMailboxLines(line.teamMailboxes),
		...putThroughLines(line.putThroughPeople)
	].join('\n');
}
