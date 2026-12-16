import type { PhoneLine, PutThroughPerson, TeamMailbox } from '$lib/data/phoneLines/phoneLine';

type Row = Record<string, unknown>;

export const phoneLineColumns =
	'id, line_code, number, name, organisation_id, mailbox, greeting, organisation:organisations(name), ' +
	'put_throughs:phone_line_put_throughs(id, name, number, when_to_use, added_at), ' +
	'team_mailboxes:phone_line_team_mailboxes(team, mailbox)';

function rowsIn(value: unknown): Row[] {
	return Array.isArray(value) ? (value as Row[]) : [];
}

function companyNameOf(organisation: unknown): string {
	const company = (organisation ?? {}) as Row;
	return String(company.name ?? '');
}

function parsePutThrough(row: Row): PutThroughPerson {
	return { id: String(row.id), name: String(row.name), number: String(row.number), whenToUse: String(row.when_to_use) };
}

function parseTeamMailbox(row: Row): TeamMailbox {
	return { team: String(row.team), mailbox: String(row.mailbox) };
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
		putThroughPeople: inOrderAdded(rowsIn(row.put_throughs)).map(parsePutThrough),
		teamMailboxes: teamMailboxes.sort((first, second) => first.team.localeCompare(second.team))
	};
}
