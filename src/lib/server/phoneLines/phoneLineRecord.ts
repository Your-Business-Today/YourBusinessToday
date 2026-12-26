import { clientConfirmationChannels, type ClientConfirmationChannel } from '$lib/data/phoneLines/clientConfirmation';
import type { PhoneLine, PhoneLineClosure, PhoneLineRinging, PutThroughPerson, TeamMailbox } from '$lib/data/phoneLines/phoneLine';
import { lineReceptionistColumns, parseLineReceptionist } from './receptionist/lineReceptionistRow';

type Row = Record<string, unknown>;

export const phoneLineColumns =
	'id, line_code, number, name, organisation_id, mailbox, greeting, organisation:organisations(name), ' +
	'ring_seconds, opens_at, closes_at, missed_call_greeting, voice_agent_number_id, voice_agent_assistant_id, is_call_out_line, ' +
	'put_throughs:phone_line_put_throughs(id, name, number, when_to_use, is_rung_first, added_at), ' +
	'team_mailboxes:phone_line_team_mailboxes(team, mailbox), ' +
	'closures:phone_line_closures(id, first_day, last_day, reason)';

/**
 * The same with what the line's voice agent was last known to hold (0505) and how it confirms a call-out to the caller
 * (0512), asks for a review (0516) and its receptionist (0517), for the page and the connector, not the call doors, which must answer calls before a migration has run.
 */
export const phoneLineWithAgentColumns = `${phoneLineColumns}, greeting_known_on_agent, client_confirmation, review_link, ${lineReceptionistColumns}`;

function rowsIn(value: unknown): Row[] {
	return Array.isArray(value) ? (value as Row[]) : [];
}

function companyNameOf(organisation: unknown): string {
	const company = (organisation ?? {}) as Row;
	return String(company.name ?? '');
}

function parsePutThrough(row: Row): PutThroughPerson {
	const isRungFirst = row.is_rung_first === true;
	return { id: String(row.id), name: String(row.name), number: String(row.number), whenToUse: String(row.when_to_use), isRungFirst };
}

const hoursAndMinutes = 5;

function timeOfDayOf(value: unknown): string {
	return String(value).slice(0, hoursAndMinutes);
}

function textOrNothing(value: unknown): string | null {
	return typeof value === 'string' ? value : null;
}

const heldChannels: string[] = Object.values(clientConfirmationChannels);

function clientConfirmationOfRow(value: unknown): ClientConfirmationChannel {
	const isHeld = typeof value === 'string' && heldChannels.includes(value);
	return isHeld ? (value as ClientConfirmationChannel) : clientConfirmationChannels.off;
}

function parseRinging(row: Row): PhoneLineRinging {
	return {
		ringSeconds: typeof row.ring_seconds === 'number' ? row.ring_seconds : null,
		opensAt: timeOfDayOf(row.opens_at),
		closesAt: timeOfDayOf(row.closes_at),
		missedCallGreeting: String(row.missed_call_greeting),
		voiceAgentNumberId: textOrNothing(row.voice_agent_number_id),
		voiceAgentAssistantId: textOrNothing(row.voice_agent_assistant_id),
		isCallOutLine: row.is_call_out_line === true,
		clientConfirmation: clientConfirmationOfRow(row.client_confirmation),
		reviewLink: textOrNothing(row.review_link)
	};
}

function parseTeamMailbox(row: Row): TeamMailbox {
	return { team: String(row.team), mailbox: String(row.mailbox) };
}

function parseClosure(row: Row): PhoneLineClosure {
	return { id: String(row.id), firstDay: String(row.first_day), lastDay: String(row.last_day), reason: String(row.reason) };
}

function inOrderAdded(rows: Row[]): Row[] {
	return [...rows].sort((first, second) => String(first.added_at).localeCompare(String(second.added_at)));
}

/** A row of phone_lines with what it embeds, as the page and the connector read it. */
export function parsePhoneLineRecord(row: Row): PhoneLine {
	const teamMailboxes = rowsIn(row.team_mailboxes).map(parseTeamMailbox);
	return {
		id: String(row.id),
		lineCode: String(row.line_code),
		number: String(row.number),
		name: String(row.name),
		organisationId: String(row.organisation_id),
		companyName: companyNameOf(row.organisation),
		mailbox: String(row.mailbox),
		greeting: String(row.greeting),
		ringing: parseRinging(row),
		greetingKnownOnAgent: textOrNothing(row.greeting_known_on_agent),
		receptionist: parseLineReceptionist(row.receptionist, row.organisation_id),
		putThroughPeople: inOrderAdded(rowsIn(row.put_throughs)).map(parsePutThrough),
		teamMailboxes: teamMailboxes.sort((first, second) => first.team.localeCompare(second.team)),
		closures: rowsIn(row.closures).map(parseClosure).sort((first, second) => first.firstDay.localeCompare(second.firstDay))
	};
}
