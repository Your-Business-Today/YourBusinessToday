import type { MadeUpRow } from '../standIn/madeUpData';

/** The latest calls of the made-up lines. */
export const madeUpLineCalls: MadeUpRow[] = [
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

/** One greeting waiting to be sent to Ellie and one refused. */
export const madeUpGreetingPushes: MadeUpRow[] = [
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
