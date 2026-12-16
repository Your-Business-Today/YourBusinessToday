/** A client account or an architect practice, with the people at it that request documents went to. */
export type ArchivedParty = {
	partyId: string;
	name: string;
	contactName: string;
	contactEmail: string;
	contacts: PartyContact[];
};

/** One person on a party's contact book and how documents reached them. */
export type PartyContact = { contactId: string; name: string; email: string; jobTitle: string; routing: string; isPrimary: boolean };

/** The two kinds of party, by the table, field names and kind number the export kept for each. */
export const PartyKinds = {
	client: { kind: '0', tableName: 'Clients', idField: 'ClientId', contactField: 'PrimaryContactName', emailField: 'PrimaryContactEmail' },
	architect: { kind: '1', tableName: 'Architects', idField: 'ArchitectId', contactField: 'ContactName', emailField: 'ContactEmail' }
} as const;

export type PartyKind = (typeof PartyKinds)[keyof typeof PartyKinds];

const routingNames: Record<string, string> = { '0': 'Off', '1': 'To', '2': 'CC', '3': 'BCC' };
const keptTrue = 'true';

/** The parties of one kind, A–Z, each with its contact book, primary contact first. */
export function partiesOf(kind: PartyKind, partyRows: Record<string, string>[], contactRows: Record<string, string>[]): ArchivedParty[] {
	const contacts = contactRows.filter((fields) => fields.PartyKind === kind.kind).map(partyContactOf);
	const contactsOfParty = (partyId: string) => contacts.filter((contact) => contact.partyId === partyId);
	return partyRows
		.map((fields) => partyOf(kind, fields, contactsOfParty(fields[kind.idField] ?? '')))
		.sort((one, other) => one.name.localeCompare(other.name));
}

function partyOf(kind: PartyKind, fields: Record<string, string>, contacts: (PartyContact & { partyId: string })[]): ArchivedParty {
	return {
		partyId: fields[kind.idField] ?? '',
		name: fields.Name ?? '',
		contactName: fields[kind.contactField] ?? '',
		contactEmail: fields[kind.emailField] ?? '',
		contacts: contacts.sort(primaryFirst)
	};
}

function partyContactOf(fields: Record<string, string>): PartyContact & { partyId: string } {
	return {
		partyId: fields.PartyId ?? '',
		contactId: fields.PartyContactId ?? '',
		name: fields.Name ?? '',
		email: fields.Email ?? '',
		jobTitle: fields.JobTitle ?? '',
		routing: routingNames[fields.DefaultRouting ?? ''] ?? '',
		isPrimary: fields.IsPrimary === keptTrue
	};
}

function primaryFirst(one: PartyContact, other: PartyContact): number {
	if (one.isPrimary !== other.isPrimary) return one.isPrimary ? -1 : 1;
	return one.name.localeCompare(other.name);
}
