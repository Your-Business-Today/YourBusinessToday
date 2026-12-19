import { describe, expect, it } from 'vitest';
import { isCallLogMoment, readsCompanyCalls } from './callLogAccess';

const jewel = 'jewel-property-serve';
const onJewel = [{ organisationId: jewel, accountId: 'katie', isManager: false }];

describe('readsCompanyCalls', () => {
	it("lets the people on the line's company read its calls", () => {
		expect(readsCompanyCalls({ accountId: 'katie', isStaff: false, organisationMemberships: onJewel }, jewel)).toBe(true);
	});

	it('keeps YBT staff who are not on the company out, because a transcript is the caller’s personal data', () => {
		expect(readsCompanyCalls({ accountId: 'support', isStaff: true, organisationMemberships: [] }, jewel)).toBe(false);
	});
});

describe('isCallLogMoment', () => {
	it('takes a moment as a call gives it, and refuses anything else', () => {
		expect(isCallLogMoment('2026-12-17T09:00:02.000Z')).toBe(true);
		expect(isCallLogMoment('2026-12-17T09:00:02+00:00')).toBe(true);
		expect(isCallLogMoment('yesterday')).toBe(false);
		expect(isCallLogMoment('2026-13-45T09:00:00Z')).toBe(false);
	});
});
