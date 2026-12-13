import { describe, expect, it } from 'vitest';
import { projectErrorLimits } from './projectErrorRules';
import { validateErrorReport } from './validateErrorReport';

const receivedAt = new Date('2026-12-13T16:30:00Z');
const report = { whatFailed: 'Object reference not set to an instance of an object', whereFailed: '/jobs/{id}/valuation', release: '2026.12.13.2', signedInRole: 'Surveyor' };

describe('an error report sent by a project', () => {
	it('is kept as sent, at the time the reporting system gives', () => {
		expect(validateErrorReport({ ...report, occurredAt: '2026-12-13T16:29:58Z' }, receivedAt)).toEqual({ ...report, occurredAt: '2026-12-13T16:29:58.000Z' });
	});

	it('takes the time it arrived when the reporting system gives none, and leaves the release and role blank when it gives none', () => {
		const { whatFailed, whereFailed } = report;
		expect(validateErrorReport({ whatFailed, whereFailed }, receivedAt)).toEqual({ whatFailed, whereFailed, release: '', signedInRole: '', occurredAt: receivedAt.toISOString() });
	});

	it('is refused by the field that does not fit its column, never cut to fit', () => {
		const tooLong = 'x'.repeat(projectErrorLimits.longestWhatFailed + 1);
		expect(validateErrorReport({ ...report, whatFailed: tooLong }, receivedAt)).toEqual({ refusal: 'whatFailed is between 1 and 500 characters.' });
		expect(validateErrorReport({ ...report, whereFailed: '' }, receivedAt)).toEqual({ refusal: 'whereFailed is between 1 and 500 characters.' });
		expect(validateErrorReport({ ...report, release: 'r'.repeat(101) }, receivedAt)).toEqual({ refusal: 'release is at most 100 characters.' });
		expect(validateErrorReport({ ...report, signedInRole: 42 }, receivedAt)).toEqual({ refusal: 'signedInRole must be text.' });
	});

	it('is refused when its time is not a time, or is ahead of the clock', () => {
		expect(validateErrorReport({ ...report, occurredAt: 'yesterday' }, receivedAt)).toMatchObject({ refusal: expect.stringContaining('occurredAt must be a date and time') });
		expect(validateErrorReport({ ...report, occurredAt: '2026-12-13T17:00:00Z' }, receivedAt)).toMatchObject({ refusal: expect.stringContaining('occurredAt is in the future') });
	});

	it('is refused when it carries anything beyond its fields, so a client record has nowhere to arrive', () => {
		expect(validateErrorReport({ ...report, customerName: 'A client' }, receivedAt)).toMatchObject({ refusal: expect.stringContaining('customerName is not a field of an error report') });
	});
});
