import { madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const lineId = '58585858-5858-4858-8858-000000000001';

const madeUpLine: MadeUpRow = {
	id: lineId,
	line_code: '2041',
	number: '+447700900141',
	name: 'Harbour Lane Reception 2041',
	organisation_id: madeUpOrganisationId,
	mailbox: 'hello@harbourlane.example',
	greeting: "Hello, you're through to Harbour Lane Consulting, Ellie speaking. Calls are recorded. How can I help?",
	organisation: { name: 'Harbour Lane Consulting' },
	put_throughs: [
		{
			id: '58585858-5858-4858-8858-000000000011',
			name: 'Office phone',
			number: '+447700900150',
			when_to_use: 'In office hours, when a caller asks for anyone by name or for the office.',
			added_at: '2026-12-01T09:00:00Z'
		},
		{
			id: '58585858-5858-4858-8858-000000000012',
			name: 'Duty mobile',
			number: '+447700900151',
			when_to_use: 'At any time, for an urgent call where the caller says what the problem is.',
			added_at: '2026-12-01T09:01:00Z'
		}
	],
	team_mailboxes: [{ team: 'accounts', mailbox: 'accounts@harbourlane.example' }]
};

/** What the phone lines page reads: the lines held, with the made-up company they answer for. */
export function phoneLinesHolding(lines: MadeUpRow[]): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { ...madeUpStaffMember.tables, phone_lines: lines } });
}

export const madeUpPhoneLines: MadeUpRow[] = [madeUpLine];
