import { domainOfEmail, domainOfWebsite, isDomainOfSite } from '$lib/data/emailDomains';
import { isFreeMailDomain } from '$lib/data/freeMailDomains';

/** The kinds of an organisation's own record an email is filed under. */
export const organisationRecordKinds = { customer: 'customer', supplier: 'supplier', lead: 'lead' } as const;

export type OrganisationRecordKind = (typeof organisationRecordKinds)[keyof typeof organisationRecordKinds];

/** One of the organisation's records with the address and website it is reached at. */
export type OrganisationRecord = { kind: OrganisationRecordKind; id: string; name: string; email: string; website: string };

/** How an address was matched to a record: the record's own address, or a company domain the record is at. */
export type OrganisationRecordMatch = OrganisationRecord & { matchedBy: 'address' | 'domain' };

/** Each address with the organisation's records it belongs to: the record's own address first, failing that its company domain. */
export type AddressRecords = { address: string; matches: OrganisationRecordMatch[] };

/** The records an address belongs to; a free mail domain such as gmail.com matches only an exact address. */
export function recordsForAddress(address: string, records: OrganisationRecord[]): AddressRecords {
	const lowerAddress = address.toLowerCase();
	const byAddress = records.filter((record) => record.email.toLowerCase() === lowerAddress);
	if (byAddress.length > 0) return { address, matches: byAddress.map((record) => ({ ...record, matchedBy: 'address' })) };
	const domain = domainOfEmail(lowerAddress);
	if (isFreeMailDomain(domain)) return { address, matches: [] };
	const byDomain = records.filter((record) => isRecordAtDomain(record, domain));
	return { address, matches: byDomain.map((record) => ({ ...record, matchedBy: 'domain' })) };
}

function isRecordAtDomain(record: OrganisationRecord, domain: string): boolean {
	const recordEmailDomain = domainOfEmail(record.email);
	const isSameMailDomain = recordEmailDomain !== '' && !isFreeMailDomain(recordEmailDomain) && recordEmailDomain === domain;
	return isSameMailDomain || isDomainOfSite(domain, domainOfWebsite(record.website));
}
