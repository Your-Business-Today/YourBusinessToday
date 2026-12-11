import { readRegisterDatesFor } from '$lib/server/companiesHouse/readRegisterDatesFor';
import { CompaniesHouseRefusal, isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { findKeptCompanyDates, isReadingOf, keepCompanyDates, keepReadRefusal } from './keptCompanyDates';
import { companyDatesRefusals } from './companyDatesRefusals';
import type { CompanyDatesReading } from '$lib/data/companyDeadlines/companyStatutoryDates';
import type { SupabaseClient } from '@supabase/supabase-js';

const notFoundStatus = 404;

/** The organisation whose dates are read: its id, and the company number on its details. */
export type DatedOrganisation = { id: string; name: string; companyNumber: string };

/** The number as typed on the organisation's details, without the spaces either side. */
export function registeredNumberOf(organisation: DatedOrganisation): string {
	const { companyNumber } = organisation;
	return companyNumber.trim();
}

/** Reads the company's dates from Companies House now and keeps them, or keeps and answers why they could not be read. */
export async function refreshCompanyDates(supabase: SupabaseClient, organisation: DatedOrganisation): Promise<CompanyDatesReading | string> {
	const companyNumber = registeredNumberOf(organisation);
	if (companyNumber === '') return companyDatesRefusals.noCompanyNumber(organisation.name);
	if (!isCompaniesHouseConfigured()) return companyDatesRefusals.noKey;
	try {
		return await keepCompanyDates(supabase, organisation.id, await readRegisterDatesFor(companyNumber));
	} catch (failure) {
		if (!(failure instanceof CompaniesHouseRefusal)) throw failure;
		return keepRefusal(supabase, organisation.id, companyNumber, failure.status);
	}
}

async function keepRefusal(supabase: SupabaseClient, organisationId: string, companyNumber: string, status: number): Promise<string> {
	const isUnknownCompany = status === notFoundStatus;
	const refusal = isUnknownCompany ? companyDatesRefusals.unknownCompany(companyNumber) : companyDatesRefusals.refusedRead(status);
	const kept = await findKeptCompanyDates(supabase, organisationId);
	const isSameCompany = kept !== null && isReadingOf(kept, companyNumber);
	await keepReadRefusal(supabase, organisationId, { companyNumber, refusal, keepsEarlierDates: isSameCompany && !isUnknownCompany });
	return refusal;
}
