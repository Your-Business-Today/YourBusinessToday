import type { PhoneLine } from './phoneLine';
import { ringingLine } from './ringingLine.fixture';

function jewelLine(lineCode: string, number: string, name: string, companyName: string, mailbox: string): PhoneLine {
	return { ...ringingLine, id: lineCode, lineCode, number, name, companyName, mailbox, putThroughPeople: [] };
}

const propertyServeTeams = [
	{ team: 'accounts', mailbox: 'accounts@jewelps.co.uk' },
	{ team: 'admin', mailbox: 'info@jewelps.co.uk' },
	{ team: 'quotes', mailbox: 'enquiries@jewelps.co.uk' }
];

/** The five Jewel lines as YBT holds them, with the numbers and mailboxes the live call mailer routes by. */
export const jewelLines: PhoneLine[] = [
	jewelLine('1011', '+447482556010', 'Jewel Emergency 1011', 'Jewel Property Serve', 'info@jewelps.co.uk'),
	{
		...jewelLine('1012', '+447863762711', 'Jewel Property Serve 1012', 'Jewel Property Serve', 'info@jewelps.co.uk'),
		teamMailboxes: propertyServeTeams
	},
	jewelLine('1013', '+447782240395', 'Jewel Passive Fire 1013', 'Jewel Passive Fire Protection', 'info@jewelpfp.co.uk'),
	jewelLine('1014', '+447401484178', 'Jewel Bespoke Build 1014', 'Jewel Bespoke Build', 'info@jewelenterprises.co.uk'),
	jewelLine('1015', '+447476955870', 'Jewel Reception 1015', 'Jewel Enterprises', 'info@jewelenterprises.co.uk')
];

/** A Vapi end-of-call report for a call to a line, as the live mailer receives it; details are the agent's call details. */
export function endOfCallReportFor(line: PhoneLine, details: Record<string, unknown>, endedReason = 'assistant-ended-call') {
	return {
		message: {
			type: 'end-of-call-report',
			endedReason,
			startedAt: '2026-11-25T14:43:03.623Z',
			endedAt: '2026-11-25T14:45:15.000Z',
			call: { id: `call-${line.lineCode}` },
			customer: { number: '+447700900999' },
			phoneNumber: { number: line.number, name: line.name },
			assistant: { name: 'Ellie' },
			recordingUrl: 'https://storage.vapi.ai/recording.wav',
			analysis: { summary: 'Asked for a call back about <the> "invoice".', structuredData: details },
			transcript: 'AI: Hello.\nUser: Hi, it is Craig.\n'
		}
	};
}
