import { describe, expect, it } from 'vitest';
import { parsePhoneLineRecord } from './phoneLineRecord';

const madeUpRow = {
	id: '58585858-5858-4858-8858-000000000001',
	line_code: '2041',
	number: '+447700900141',
	name: 'Harbour Lane Reception 2041',
	organisation_id: '22222222-2222-4222-8222-222222222222',
	mailbox: 'hello@harbourlane.example',
	greeting: 'Hello.',
	organisation: { name: 'Harbour Lane Consulting' },
	put_throughs: [
		{ id: 'second', name: 'Duty mobile', number: '+447700900151', when_to_use: 'Urgent.', added_at: '2026-12-01T09:01:00Z' },
		{ id: 'first', name: 'Office phone', number: '+447700900150', when_to_use: 'Office.', added_at: '2026-12-01T09:00:00Z' }
	],
	team_mailboxes: [
		{ team: 'quotes', mailbox: 'quotes@harbourlane.example' },
		{ team: 'accounts', mailbox: 'accounts@harbourlane.example' }
	]
};

describe('a phone line as it is read', () => {
	const line = parsePhoneLineRecord(madeUpRow);

	it('names the company it answers for', () => {
		expect(line.companyName).toBe('Harbour Lane Consulting');
	});

	it('lists who callers may be put through to in the order they were added', () => {
		expect(line.putThroughPeople.map((person) => person.id)).toEqual(['first', 'second']);
	});

	it('lists the team mailboxes by team', () => {
		expect(line.teamMailboxes.map((teamMailbox) => teamMailbox.team)).toEqual(['accounts', 'quotes']);
	});

	it('holds no one when the line has nobody to put callers through to', () => {
		const bareLine = parsePhoneLineRecord({ ...madeUpRow, put_throughs: null, team_mailboxes: undefined });
		expect(bareLine.putThroughPeople).toEqual([]);
		expect(bareLine.teamMailboxes).toEqual([]);
	});
});
