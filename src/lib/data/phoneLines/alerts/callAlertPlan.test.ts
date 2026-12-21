import { describe, expect, it } from 'vitest';
import type { ArchivedCall } from '../archivedCall';
import { callAlertsDue, isWorkingDay, type LineDay } from './callAlertPlan';
import { callAlertSubject, callAlertText } from './callAlertWords';

function agentCall(id: string, endedReason: string | null): ArchivedCall {
	return { id, lineCode: '1015', lineName: 'Jewel Reception 1015', caller: null, startedAt: '2026-12-21T10:00:00Z', endedAt: '2026-12-21T10:01:00Z', endedReason, summary: '' };
}

const quietReception: LineDay = {
	lineId: 'line-1015',
	organisationId: 'organisation-jel',
	lineCode: '1015',
	lineName: 'Jewel Reception 1015',
	companyName: 'Jewel Enterprises',
	mailbox: 'info@jewel.example',
	closesAt: '16:00',
	closures: [],
	callsToday: 0,
	agentCallsToday: [],
	alertedCallIds: [],
	isQuietDayAlerted: false
};

const mondayAfterClosing = new Date('2026-12-21T16:15:00Z');
const mondayMorning = new Date('2026-12-21T12:15:00Z');

describe('a line that goes quiet', () => {
	it('is told the same day once its office has closed with no call taken', () => {
		expect(callAlertsDue([quietReception], mondayAfterClosing)).toEqual([{ ...quietReception, failedCalls: [], failedCount: 0, isQuiet: true }]);
	});

	it('is not told while the office is still open', () => {
		expect(callAlertsDue([quietReception], mondayMorning)).toEqual([]);
	});

	it('is not told on a day it took a call', () => {
		expect(callAlertsDue([{ ...quietReception, callsToday: 1 }], mondayAfterClosing)).toEqual([]);
	});

	it('is told once a day', () => {
		expect(callAlertsDue([{ ...quietReception, isQuietDayAlerted: true }], mondayAfterClosing)).toEqual([]);
	});

	it.each([
		['a Saturday', '2026-12-19', []],
		['Christmas Day', '2026-12-25', []],
		['a day the line is closed for', '2026-12-22', [{ id: 'c', firstDay: '2026-12-22', lastDay: '2027-01-01', reason: 'Christmas shutdown' }]],
		['an ordinary Monday', '2026-12-21', []]
	])('takes %s as a working day or not', (_, day, closures) => {
		expect(isWorkingDay(closures, day)).toBe(day === '2026-12-21');
	});
});

describe('a call that fails', () => {
	const busyReception = { ...quietReception, callsToday: 3, agentCallsToday: [agentCall('a', 'customer-ended-call'), agentCall('b', 'silence-timed-out')] };

	it('is told the same day, during the day, with only the failed calls', () => {
		expect(callAlertsDue([busyReception], mondayMorning)).toEqual([{ ...busyReception, failedCalls: [agentCall('b', 'silence-timed-out')], failedCount: 1, isQuiet: false }]);
	});

	it('is told once', () => {
		expect(callAlertsDue([{ ...busyReception, alertedCallIds: ['b'] }], mondayMorning)).toEqual([]);
	});
});

describe('the alert email', () => {
	const alert = { ...quietReception, failedCalls: [agentCall('b', 'silence-timed-out')], failedCount: 1, isQuiet: true };

	it('names the company, the line and what went wrong in its subject', () => {
		expect(callAlertSubject(alert)).toBe('Jewel Enterprises phone line 1015 (Jewel Reception 1015): 1 call failed and no calls today');
	});

	it('lists each failed call with how it ended, and says where every call is', () => {
		const text = callAlertText(alert, 'https://portal.example/calls');
		expect(text).toContain('silence timed out');
		expect(text).toContain('took no calls today');
		expect(text).toContain('https://portal.example/calls');
	});
});
