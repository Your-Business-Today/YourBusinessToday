import { describe, expect, it } from 'vitest';
import { CallWays, ringGroupOf, wayForCall } from './callWay';
import { dutyMobile, officePhone, ringingLine } from './ringingLine.fixture';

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

	it('goes out of hours on a day the line is closed, such as a Christmas shutdown', () => {
		const shutdown = { id: 'c1', firstDay: '2026-12-21', lastDay: '2027-01-01', reason: 'Christmas shutdown' };
		const line = { ...ringingLine, closures: [shutdown] };
		expect(wayForCall(line, new Date('2026-12-22T09:30:00Z'))).toBe(CallWays.outOfHours);
		expect(wayForCall(line, new Date('2026-12-15T09:30:00Z'))).toBe(CallWays.rangTheTeam);
	});

	it('goes to the agent alone when the line has no ring time', () => {
		const line = { ...ringingLine, ringing: { ...ringingLine.ringing, ringSeconds: null } };
		expect(wayForCall(line, new Date('2026-12-15T09:30:00Z'))).toBe(CallWays.agentOnly);
	});

	it('goes to the agent alone when nobody on the line rings first', () => {
		const line = { ...ringingLine, putThroughPeople: [dutyMobile] };
		expect(wayForCall(line, new Date('2026-12-15T09:30:00Z'))).toBe(CallWays.agentOnly);
	});

	it.each([
		['a Saturday night', '2026-12-19T03:00:00Z'],
		['Christmas Day', '2026-12-25T10:00:00Z'],
		['a weekday evening', '2026-12-15T21:30:00Z']
	])('rings the call-out team at any hour on a call-out line: %s', (_, moment) => {
		const line = { ...ringingLine, ringing: { ...ringingLine.ringing, isCallOutLine: true } };
		expect(wayForCall(line, new Date(moment))).toBe(CallWays.rangTheTeam);
	});

	it('still hands a call-out line to the agent on a day the line is closed', () => {
		const closed = { id: 'c1', firstDay: '2026-12-25', lastDay: '2026-12-25', reason: 'Christmas Day' };
		const line = { ...ringingLine, closures: [closed], ringing: { ...ringingLine.ringing, isCallOutLine: true } };
		expect(wayForCall(line, new Date('2026-12-25T10:00:00Z'))).toBe(CallWays.outOfHours);
	});

	it('rings only the people who ring first', () => {
		expect(ringGroupOf(ringingLine)).toEqual([officePhone.number]);
	});
});
