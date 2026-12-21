import { describe, expect, it } from 'vitest';
import { callFailureSummary, type SummarisedCall } from './callFailureSummary';
import { callLogEnding, isFailedCall } from './callFailures';

function call(lineCode: string, startedAt: string, seconds: number, endedReason: string | null, hasTranscript = true): SummarisedCall {
	const endedAt = new Date(Date.parse(startedAt) + seconds * 1000).toISOString();
	return { id: startedAt, lineCode, lineName: '', caller: null, startedAt, endedAt, endedReason, summary: '', hasTranscript };
}

describe('which calls failed', () => {
	it.each([
		['customer-ended-call', false],
		['assistant-forwarded-call', false],
		['assistant-said-end-call-phrase', false],
		['silence-timed-out', true],
		['call.start.error-get-assistant', true],
		[null, true]
	])('%s is failed: %s', (endedReason, isFailed) => {
		expect(isFailedCall(endedReason)).toBe(isFailed);
	});
});

describe('how the call log shows a call ended', () => {
	it('marks a failed call as failed', () => {
		expect(callLogEnding('silence-timed-out')).toBe('Failed: silence timed out');
		expect(callLogEnding('customer-ended-call')).toBe('customer ended call');
	});
});

describe("a company's failure summary, as jewel-telephony's SUMMARY.md gave it", () => {
	const calls = [
		call('1015', '2026-11-25T14:53:00Z', 2, 'call.start.error-get-assistant', false),
		call('1015', '2026-11-24T10:00:00Z', 3, 'call.start.error-get-assistant', false),
		call('1015', '2026-12-10T15:56:00Z', 40, 'silence-timed-out'),
		call('1015', '2026-12-11T09:00:00Z', 10, 'customer-ended-call'),
		call('1014', '2026-12-11T09:30:00Z', 60, 'assistant-forwarded-call')
	];
	const summary = callFailureSummary(calls);

	it('counts the calls, the normal and the failed, and the failure rate', () => {
		expect(summary.overview).toMatchObject({ calls: 5, normal: 2, failed: 3, failurePercent: 60, emptyTranscripts: 2, shortHangUps: 1 });
	});

	it('gives the median length in seconds', () => {
		const { overview } = summary;
		expect(overview.medianSeconds).toBe(10);
	});

	it('lists each way calls failed, the most common first, with its lines and when it was last seen', () => {
		expect(summary.kinds).toEqual([
			{ endedReason: 'call.start.error-get-assistant', count: 2, lineCodes: ['1015'], lastSeenAt: '2026-11-25T14:53:00Z' },
			{ endedReason: 'silence-timed-out', count: 1, lineCodes: ['1015'], lastSeenAt: '2026-12-10T15:56:00Z' }
		]);
	});

	it('says nothing failed when there were no calls', () => {
		expect(callFailureSummary([])).toEqual({
			overview: { calls: 0, normal: 0, failed: 0, failurePercent: null, medianSeconds: null, emptyTranscripts: 0, shortHangUps: 0 },
			kinds: []
		});
	});
});
