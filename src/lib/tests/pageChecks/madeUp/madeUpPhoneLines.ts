import { madeUpGreetingPushes, madeUpLineCalls } from './madeUpPhoneLineCalls';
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
	opens_at: '08:00:00', closes_at: '16:00:00',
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
			account: { email: 'dan@harbourlane.example' },
			when_to_use: 'At any time, for an urgent call where the caller says what the problem is.',
			is_rung_first: false,
			added_at: '2026-12-01T09:01:00Z'
		}
	],
	team_mailboxes: [{ team: 'accounts', mailbox: 'accounts@harbourlane.example' }],
	closures: [{ id: '58585858-5858-4858-8858-000000000031', first_day: '2026-12-24', last_day: '2027-01-01', reason: 'Christmas shutdown' }]
};

const madeUpChatbotId = '58585858-5858-4858-8858-000000000051';

const madeUpRequestsProject = { id: '58585858-5858-4858-8858-000000000061', name: 'Harbour Lane support', organisation_id: madeUpOrganisationId, client_id: null };

const madeUpReceptionistLine: MadeUpRow = {
	...madeUpLine,
	id: '58585858-5858-4858-8858-000000000002',
	line_code: '2042',
	number: '+447700900142',
	name: 'Harbour Lane Bookings 2042',
	greeting: 'Hello, Harbour Lane Consulting, you are speaking to our AI receptionist. How can I help?',
	voice_agent_number_id: null,
	voice_agent_assistant_id: null,
	greeting_known_on_agent: null,
	put_throughs: [
		{
			id: '58585858-5858-4858-8858-000000000013',
			name: 'Dan Hughes',
			number: '+447700900152',
			when_to_use: 'When a caller asks about a booking already made.',
			is_rung_first: false,
			passed_on_from: '09:00:00',
			passed_on_until: '17:00:00',
			is_passed_on_every_day: false,
			added_at: '2026-12-01T09:02:00Z'
		}
	],
	team_mailboxes: [],
	closures: [],
	receptionist: { organisation_id: madeUpOrganisationId, chatbot_id: madeUpChatbotId, is_answering: true, chatbot: { name: 'Front desk' }, requests_project: madeUpRequestsProject }
};

const madeUpChatbots: MadeUpRow[] = [
	{ id: madeUpChatbotId, organisation_id: madeUpOrganisationId, name: 'Front desk', purpose: 'Answers what callers ask.', made_at: '2026-12-01T09:00:00Z' }
];

export const madeUpPhoneLines: MadeUpRow[] = [madeUpLine, madeUpReceptionistLine];

/** What the phone lines page reads: the lines held, with the made-up company they answer for, and their latest calls. */
export function phoneLinesHolding(lines: MadeUpRow[]): MadeUpData {
	const calls = lines.length === 0 ? [] : madeUpLineCalls;
	const pushes = lines.length === 0 ? [] : madeUpGreetingPushes;
	const modules = lines.length === 0 ? [] : [{ organisation_id: madeUpOrganisationId, module: 'business_brain', is_on: true }];
	const receptionistTables = { organisation_modules: modules, business_brain_chatbots: madeUpChatbots, projects: lines.length === 0 ? [] : [madeUpRequestsProject] };
	const tables = { ...madeUpStaffMember.tables, ...receptionistTables, phone_lines: lines, phone_line_calls: calls, phone_line_agent_pushes: pushes };
	return madeUpTogether(madeUpStaffMember, { tables });
}
