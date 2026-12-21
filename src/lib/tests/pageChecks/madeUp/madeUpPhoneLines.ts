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
	ring_seconds: 20,
	opens_at: '08:00:00',
	closes_at: '16:00:00',
	missed_call_greeting: "Sorry the team couldn't get to the phone. This is Ellie, I can take a message for them.",
	voice_agent_number_id: 'made-up-number-2041',
	voice_agent_assistant_id: 'made-up-assistant-2041',
	greeting_known_on_agent: "Hello, Harbour Lane Consulting, Ellie speaking. How can I help?",
	client_confirmation: 'off',
	put_throughs: [
		{
			id: '58585858-5858-4858-8858-000000000011',
			name: 'Office phone',
			number: '+447700900150',
			when_to_use: 'In office hours, when a caller asks for anyone by name or for the office.',
			is_rung_first: true,
			added_at: '2026-12-01T09:00:00Z'
		},
		{
			id: '58585858-5858-4858-8858-000000000012',
			name: 'Duty mobile',
			number: '+447700900151',
			when_to_use: 'At any time, for an urgent call where the caller says what the problem is.',
			is_rung_first: false,
			added_at: '2026-12-01T09:01:00Z'
		}
	],
	team_mailboxes: [{ team: 'accounts', mailbox: 'accounts@harbourlane.example' }],
	closures: [{ id: '58585858-5858-4858-8858-000000000031', first_day: '2026-12-24', last_day: '2027-01-01', reason: 'Christmas shutdown' }]
};

const madeUpCalls: MadeUpRow[] = [
	{
		id: '58585858-5858-4858-8858-000000000021',
		caller: '+447700900901',
		way: 'rang_the_team',
		outcome: 'answered',
		answered_by: 'Office phone',
		answered_seconds: 184,
		started_at: '2026-12-15T09:42:00Z',
		line: { line_code: '2041' }
	},
	{
		id: '58585858-5858-4858-8858-000000000022',
		caller: '+447700900902',
		way: 'rang_the_team',
		outcome: 'missed',
		answered_by: null,
		answered_seconds: null,
		started_at: '2026-12-15T11:05:00Z',
		line: { line_code: '2041' }
	}
];

const madeUpPushes: MadeUpRow[] = [
	{
		id: '58585858-5858-4858-8858-000000000041',
		setting: 'first_message',
		known_value: "Hello, Harbour Lane Consulting, Ellie speaking. How can I help?",
		new_value: "Hello, you're through to Harbour Lane Consulting, Ellie speaking. Calls are recorded. How can I help?",
		asked_at: '2026-12-16T10:00:00Z',
		outcome: null,
		note: null,
		decided_at: null,
		line: { line_code: '2041', name: 'Harbour Lane Reception 2041' }
	},
	{
		id: '58585858-5858-4858-8858-000000000042',
		setting: 'first_message',
		known_value: 'Hello, Harbour Lane.',
		new_value: "Hello, Harbour Lane Consulting, Ellie speaking. How can I help?",
		asked_at: '2026-12-14T10:00:00Z',
		outcome: 'refused_drift',
		note: "Ellie's greeting was changed outside YBT, so nothing was sent.",
		decided_at: '2026-12-14T10:05:00Z',
		line: { line_code: '2041', name: 'Harbour Lane Reception 2041' }
	}
];

/** What the phone lines page reads: the lines held, with the made-up company they answer for, and their latest calls. */
export function phoneLinesHolding(lines: MadeUpRow[]): MadeUpData {
	const calls = lines.length === 0 ? [] : madeUpCalls;
	const pushes = lines.length === 0 ? [] : madeUpPushes;
	const tables = { ...madeUpStaffMember.tables, phone_lines: lines, phone_line_calls: calls, phone_line_agent_pushes: pushes };
	return madeUpTogether(madeUpStaffMember, { tables });
}

export const madeUpPhoneLines: MadeUpRow[] = [madeUpLine];
