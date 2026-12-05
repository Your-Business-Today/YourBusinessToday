import { readOfficerSeats } from '$lib/server/companiesHouse/getOfficerAppointments';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { officerChangesOf, type OfficerChangesReading } from '$lib/data/changes/officerChanges';

export const officerChangesUnread = {
	notAnOfficer: 'This person is not linked to a Companies House officer record, so no appointments are known.',
	notConfigured: 'Companies House is not connected, so appointments cannot be read.',
	failed: 'Companies House could not be read just now.'
} as const;

/** The appointments and resignations Companies House lists for the person, read as their record is opened. */
export async function readOfficerChanges(officerId: string | null): Promise<OfficerChangesReading> {
	if (officerId === null) return { changes: [], unreadReason: officerChangesUnread.notAnOfficer };
	if (!isCompaniesHouseConfigured()) return { changes: [], unreadReason: officerChangesUnread.notConfigured };
	const seats = await readOfficerSeats(officerId).catch(() => null);
	if (seats === null) return { changes: [], unreadReason: officerChangesUnread.failed };
	return { changes: officerChangesOf(seats), unreadReason: null };
}
