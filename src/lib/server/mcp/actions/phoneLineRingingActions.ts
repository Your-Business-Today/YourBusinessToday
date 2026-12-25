import { clientConfirmationChannelsOffered } from '$lib/data/phoneLines/clientConfirmation';
import { phoneLineFields, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
import { objectSchema, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import { phoneLineGuidance } from './phoneLineRuns';
import { readCalls, saveRinging } from './phoneLineRingingRuns';

const ringingGuidance =
	`${phoneLineGuidance} A line rings the people marked to ring first (save_phone_line_put_through with isRungFirst) ` +
	'for its ring time in office hours, Monday to Friday, UK time, bank holidays closed; the first to press 1 takes the ' +
	'call. Nobody answering hands the call to the voice agent with the missed-call greeting; out of hours it answers ' +
	'straight away. A call-out line (isCallOutLine) rings at any hour instead, and texts its team each message the voice agent ' +
	'takes. This happens only once the line number sends its calls to YBT (docs/phone-lines.md).';

export const phoneLineRingingActions: McpAction[] = [
	{
		name: 'set_phone_line_ringing',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: 'set how a phone line rings the team before the voice agent answers: ring time, office hours, missed-call greeting and the agent ids',
		guidance: ringingGuidance,
		inputSchema: objectSchema(
			{
				[phoneLineFields.lineCode]: textField('The line code, such as 1012'),
				[phoneLineFields.ringSeconds]: {
					type: 'integer',
					description: `Seconds the team is rung, ${phoneLineLimits.shortestRingSeconds} to ${phoneLineLimits.longestRingSeconds}; left out, the agent answers every call straight away`
				},
				[phoneLineFields.opensAt]: textField('When the office opens, Monday to Friday, UK time, such as 08:00'),
				[phoneLineFields.closesAt]: textField('When it closes, such as 16:00'),
				[phoneLineFields.missedCallGreeting]: textField(`How the agent opens a call the team missed, at most ${phoneLineLimits.longestMissedCallGreeting} characters`),
				[phoneLineFields.voiceAgentNumberId]: textField("The voice agent's id for the line's number; needed to ring the team first"),
				[phoneLineFields.voiceAgentAssistantId]: textField("The voice agent's assistant id for the line; needed to ring the team first"),
				[phoneLineFields.isCallOutLine]: {
					type: 'boolean',
					description: "Whether it is a call-out line, such as an emergency line: it rings the team at any hour, not only office hours, and texts everyone rung first each message the agent takes; left out, it is not"
				},
				[phoneLineFields.clientConfirmation]: {
					type: 'string',
					enum: clientConfirmationChannelsOffered,
					description: 'How the caller of a call-out (an urgent call, or any message on a call-out line) is told it was taken: off, or text to their UK mobile; left out, off. WhatsApp is not built yet. On a call-out line set to text, its engineers are also texted a link to accept the call-out, and the caller who accepted it'
				},
				[phoneLineFields.reviewLink]: textField(`Where a caller who agreed to it is asked for a review after a finished call-out, an https link of at most ${phoneLineLimits.longestReviewLink} characters; left out, no review is asked for`)
			},
			[phoneLineFields.lineCode, phoneLineFields.opensAt, phoneLineFields.closesAt, phoneLineFields.missedCallGreeting]
		),
		run: saveRinging
	},
	{
		name: 'read_phone_line_calls',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'the latest calls that reached the client phone lines through YBT: the way each went, whether a person answered and who',
		guidance: ringingGuidance,
		inputSchema: objectSchema({}),
		run: readCalls
	}
];
