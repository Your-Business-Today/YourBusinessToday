import type { OrganisationMailbox } from '$lib/data/organisationMailboxRules';
import type { AddressRecords, OrganisationRecordMatch } from '$lib/data/organisationEmailRecords';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

/** The organisation's named mailboxes, one to a line. */
export function describeOrganisationMailboxes(organisation: Organisation, mailboxes: OrganisationMailbox[]): string {
	if (mailboxes.length === 0) return `${organisation.name} has named no mailbox for triage yet. name_organisation_mailbox names one.`;
	const lines = mailboxes.map((held) => `- ${held.mailbox}, named ${held.namedAt}`);
	return [`Mailboxes ${organisation.name} has named for triage:`, ...lines].join('\n');
}

/** Each address of an email with the organisation's records it belongs to, ready to file under. */
export function describeOrganisationRecordsForEmail(addresses: AddressRecords[]): string {
	return addresses.map(describeAddress).join('\n');
}

function describeAddress({ address, matches }: AddressRecords): string {
	if (matches.length === 0) return `${address}: nobody the organisation holds.`;
	return `${address}: ${matches.map(describeMatch).join('; ')}`;
}

function describeMatch(match: OrganisationRecordMatch): string {
	const how = match.matchedBy === 'address' ? 'by its address' : 'by its company domain';
	return `${match.kind} ${match.name} (recordKind ${match.kind}, recordId ${match.id}), ${how}`;
}
