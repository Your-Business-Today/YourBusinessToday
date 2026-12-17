import { describe, expect, it } from 'vitest';
import type { PhoneLine, PutThroughPerson } from './phoneLine';
import { CallWays, ringGroupOf, wayForCall } from './callWay';

const officePhone: PutThroughPerson = { id: 'p1', name: 'Office phone', number: '+447700900150', whenToUse: 'Office', isRungFirst: true };
const dutyMobile: PutThroughPerson = { id: 'p2', name: 'Duty mobile', number: '+447700900151', whenToUse: 'Urgent', isRungFirst: false };

const ringingLine: PhoneLine = {
	id: 'line',
	lineCode: '2041',
	number: '+447700900141',
	name: 'Harbour Lane Reception 2041',
	organisationId: 'company',
	companyName: 'Harbour Lane Consulting',
	mailbox: 'hello@harbourlane.example',
	greeting: 'Hello.',
	putThroughPeople: [officePhone, dutyMobile],
	teamMailboxes: [],
	ringing: {
		ringSeconds: 20,
		opensAt: '08:00',
		closesAt: '16:00',
		missedCallGreeting: 'Sorry the team could not get to the phone.',
		voiceAgentNumberId: 'number',
		voiceAgentAssistantId: 'assistant'
	}
};

describe('the way a call goes', () => {
	it.each([
		['a Tuesday morning in winter', '2026-12-15T09:30:00Z', CallWays.rangTheTeam],
		['a summer morning, on British Summer Time', '2026-07-14T07:30:00Z', CallWays.rangTheTeam],
		['just before the office opens in summer', '2026-07-14T06:59:00Z', CallWays.outOfHours],
		['the minute the office closes', '2026-12-15T16:00:00Z', CallWays.outOfHours],
		['a Saturday', '2026-12-19T10:00:00Z', CallWays.outOfHours],
		['Christmas Day', '2026-12-25T10:00:00Z', CallWays.outOfHours],
		['the Boxing Day bank holiday moved to Monday', '2026-12-28T10:00:00Z', CallWays.outOfHours],
		['Easter Monday', '2027-03-29T10:00:00Z', CallWays.outOfHours]
	])('rings the team only in office hours: %s', (_, moment, way) => {
		expect(wayForCall(ringingLine, new Date(moment))).toBe(way);
	});

	it('goes to the agent alone when the line has no ring time', () => {
		const line = { ...ringingLine, ringing: { ...ringingLine.ringing, ringSeconds: null } };
		expect(wayForCall(line, new Date('2026-12-15T09:30:00Z'))).toBe(CallWays.agentOnly);
	});

	it('goes to the agent alone when nobody on the line rings first', () => {
		const line = { ...ringingLine, putThroughPeople: [dutyMobile] };
		expect(wayForCall(line, new Date('2026-12-15T09:30:00Z'))).toBe(CallWays.agentOnly);
	});

	it('rings only the people who ring first', () => {
		expect(ringGroupOf(ringingLine)).toEqual([officePhone.number]);
	});
});
