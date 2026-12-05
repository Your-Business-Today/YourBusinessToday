import { companiesHouseApiOrigin, requestCompaniesHouse } from './companiesHouseRequest';
import { parseOfficerAppointments, parseOfficerSeats, type OfficerAppointments } from './officerAppointmentRecord';
import type { OfficerSeat } from '$lib/data/changes/officerChanges';

const longestResultPage = 50;

export async function getOfficerAppointments(officerId: string): Promise<OfficerAppointments> {
	return parseOfficerAppointments(await requestCompaniesHouse(officerAppointmentsUrl(officerId)));
}

export async function readOfficerSeats(officerId: string): Promise<OfficerSeat[]> {
	return parseOfficerSeats(await requestCompaniesHouse(officerAppointmentsUrl(officerId)));
}

export function officerAppointmentsUrl(officerId: string): URL {
	const url = new URL(`/officers/${encodeURIComponent(officerId)}/appointments`, companiesHouseApiOrigin);
	url.searchParams.set('items_per_page', String(longestResultPage));
	return url;
}
