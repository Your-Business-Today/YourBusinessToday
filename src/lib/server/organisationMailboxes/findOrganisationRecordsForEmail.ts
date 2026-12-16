import type { SupabaseClient } from '@supabase/supabase-js';
import { findCustomers } from '$lib/server/books/customers';
import { findSuppliers } from '$lib/server/books/suppliers/suppliers';
import { domainOfEmail } from '$lib/data/emailDomains';
import { isFreeMailDomain } from '$lib/data/freeMailDomains';
import { literalInLike } from '$lib/server/schema/likePattern';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import {
	organisationRecordKinds,
	recordsForAddress,
	type AddressRecords,
	type OrganisationRecord
} from '$lib/data/organisationEmailRecords';

type LeadRow = { id: string; name: string; email: string | null; website: string | null };

const noWebsite = '';

/** Who each address of an email is among the organisation's own customers, suppliers and leads. */
export async function findOrganisationRecordsForEmail(
	supabase: SupabaseClient,
	organisationId: string,
	addresses: string[]
): Promise<AddressRecords[]> {
	const records = await readOrganisationRecords(supabase, organisationId, addresses);
	return addresses.map((address) => recordsForAddress(address, records));
}

async function readOrganisationRecords(supabase: SupabaseClient, organisationId: string, addresses: string[]): Promise<OrganisationRecord[]> {
	const [customers, suppliers, leads] = await Promise.all([
		findCustomers(supabase, organisationId),
		findSuppliers(supabase, organisationId),
		findLeadsKeptBy(supabase, organisationId, addresses)
	]);
	const customerRecords = customers
		.filter((customer) => !customer.isArchived)
		.map(({ id, name, email }) => ({ kind: organisationRecordKinds.customer, id, name, email, website: noWebsite }));
	const supplierRecords = suppliers.map(({ id, name, email }) => ({ kind: organisationRecordKinds.supplier, id, name, email, website: noWebsite }));
	return [...customerRecords, ...supplierRecords, ...leads];
}

async function findLeadsKeptBy(supabase: SupabaseClient, organisationId: string, addresses: string[]): Promise<OrganisationRecord[]> {
	const { data, error } = await supabase
		.from('clients')
		.select('id, name, email, website')
		.eq('kept_by_organisation_id', organisationId)
		.or(leadSearchFor(addresses));
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as LeadRow[]).map((row) => ({
		kind: organisationRecordKinds.lead,
		id: row.id,
		name: row.name,
		email: row.email ?? '',
		website: row.website ?? noWebsite
	}));
}

function leadSearchFor(addresses: string[]): string {
	const byAddress = addresses.map((address) => `email.ilike.${literalInLike(address)}`);
	const companyDomains = addresses.map(domainOfEmail).filter((domain) => domain !== '' && !isFreeMailDomain(domain));
	const byDomain = [...new Set(companyDomains)].flatMap((domain) => [
		`email.ilike.%@${literalInLike(domain)}`,
		`website.ilike.%${literalInLike(domain)}%`
	]);
	return [...byAddress, ...byDomain].join(',');
}
