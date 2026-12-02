import { readPitchDay, validateSampleUrl, validateSentTo, type PitchStepInput } from '$lib/data/websitePitch/pitchStepRules';
import { dayOf } from '$lib/data/days';
import { objectSchema, readText, textField } from '../actionTypes';
import { recordStepOnLead } from './recordStepOnLead';
import type { McpAction } from '../actionTypes';

const clientIdField = textField('The client id, as list_website_pitch_prospects gives it');
const noInput: PitchStepInput = { sampleUrl: '', sentTo: '', day: '' };

export const websitePitchActions: McpAction[] = [
	{
		name: 'record_pitch_sample_built',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'record that a sample site has been built for a Prospect flagged for a website pitch, with its link',
		guidance: 'Build the sample from what read_client knows of the company, then record it here. Its next step becomes sending it.',
		inputSchema: objectSchema({ clientId: clientIdField, sampleUrl: textField('The public link to the sample site') }, ['clientId', 'sampleUrl']),
		run: async (caller, input) => {
			const sampleUrl = readText(input, 'sampleUrl');
			const refusal = validateSampleUrl(sampleUrl);
			if (refusal !== null) return refusal;
			return recordStepOnLead(caller, readText(input, 'clientId'), 'sample_built', { ...noInput, sampleUrl });
		}
	},
	{
		name: 'record_pitch_sample_sent',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'record that the sample site was sent to the lead: to whom, and on which day',
		guidance:
			'Send it with prepare_email and record_email_sent, or however it went, then record it here. Its next step ' +
			'becomes following it up to book a meeting.',
		inputSchema: objectSchema(
			{ clientId: clientIdField, sentTo: textField('Who it went to, by name or email'), sentOn: textField('The day it went, YYYY-MM-DD; today if left out') },
			['clientId', 'sentTo']
		),
		run: async (caller, input) => {
			const sentTo = readText(input, 'sentTo');
			const sentToRefusal = validateSentTo(sentTo);
			if (sentToRefusal !== null) return sentToRefusal;
			const sentOn = readPitchDay('sentOn', readText(input, 'sentOn'), false);
			if ('refusal' in sentOn) return sentOn.refusal;
			const day = sentOn.day === '' ? dayOf(Date.now()) : sentOn.day;
			return recordStepOnLead(caller, readText(input, 'clientId'), 'sample_sent', { ...noInput, sentTo, day });
		}
	},
	{
		name: 'record_pitch_meeting_booked',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'record that a meeting is booked with a lead after its sample site, and the day it is on',
		guidance: 'The lead’s next step becomes the meeting itself, due on its day.',
		inputSchema: objectSchema({ clientId: clientIdField, meetingOn: textField('The day of the meeting, YYYY-MM-DD') }, ['clientId', 'meetingOn']),
		run: async (caller, input) => {
			const meetingOn = readPitchDay('meetingOn', readText(input, 'meetingOn'), true);
			if ('refusal' in meetingOn) return meetingOn.refusal;
			return recordStepOnLead(caller, readText(input, 'clientId'), 'meeting_booked', { ...noInput, day: meetingOn.day });
		}
	}
];
