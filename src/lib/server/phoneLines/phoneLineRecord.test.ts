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
	ring_seconds: 20,
	is_call_out_line: true,
	client_confirmation: 'text',
	review_link: 'https://g.page/r/made-up/review',
	opens_at: '08:00:00',
	closes_at: '16:30:00',
	missed_call_greeting: 'Sorry the team could not get to the phone.',
	voice_agent_number_id: 'number-2041',
	voice_agent_assistant_id: null,
	put_throughs: [
		{ id: 'second', name: 'Duty mobile', number: '+447700900151', when_to_use: 'Urgent.', passed_on_from: '07:30:00', passed_on_until: '22:00:00', is_passed_on_every_day: true, account: { email: 'dana@harbourlane.example' }, added_at: '2026-12-01T09:01:00Z' },
		{ id: 'first', name: 'Office phone', number: '+447700900150', when_to_use: 'Office.', is_rung_first: true, added_at: '2026-12-01T09:00:00Z' }
	],
	team_mailboxes: [
		{ team: 'quotes', mailbox: 'quotes@harbourlane.example' },
		{ team: 'accounts', mailbox: 'accounts@harbourlane.example' }
	],
	closures: [
		{ id: 'easter', first_day: '2027-03-26', last_day: '2027-03-29', reason: 'Easter' },
		{ id: 'christmas', first_day: '2026-12-24', last_day: '2027-01-01', reason: 'Christmas shutdown' }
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

	it('gives the address messages for each of them go to, when one is held', () => {
		expect(line.putThroughPeople.map((person) => person.accountEmail)).toEqual([null, 'dana@harbourlane.example']);
	});

	it('gives the hours the receptionist may ring each of them in, when they are held', () => {
		expect(line.putThroughPeople.map((person) => person.callHours)).toEqual([null, { from: '07:30', until: '22:00', isEveryDay: true }]);
	});

	it('reads how the line rings the team, its hours as hours and minutes', () => {
		expect(line.ringing).toEqual({
			ringSeconds: 20,
			opensAt: '08:00',
			closesAt: '16:30',
			missedCallGreeting: 'Sorry the team could not get to the phone.',
			voiceAgentNumberId: 'number-2041',
			voiceAgentAssistantId: null,
			isCallOutLine: true,
			clientConfirmation: 'text',
			reviewLink: 'https://g.page/r/made-up/review'
		});
		expect(line.putThroughPeople.map((person) => person.isRungFirst)).toEqual([true, false]);
	});

	it('lists the team mailboxes by team', () => {
		expect(line.teamMailboxes.map((teamMailbox) => teamMailbox.team)).toEqual(['accounts', 'quotes']);
	});

	it('lists the days closed, soonest first', () => {
		expect(line.closures.map((closure) => closure.id)).toEqual(['christmas', 'easter']);
		expect(line.closures[0].lastDay).toBe('2027-01-01');
	});

	it('holds no one when the line has nobody to put callers through to', () => {
		const bareLine = parsePhoneLineRecord({ ...madeUpRow, put_throughs: null, team_mailboxes: undefined, closures: null });
		expect(bareLine.putThroughPeople).toEqual([]);
		expect(bareLine.teamMailboxes).toEqual([]);
		expect(bareLine.closures).toEqual([]);
	});
});
