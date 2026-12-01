import { describe, expect, it } from 'vitest';
import { describeWebsiteCheck, isCheckDue, isWebsitePitch } from './websiteCheck';
import { validateWebsiteCheck } from './websiteCheckRules';

const weakCheck = {
	clientId: 'client-wilson',
	website: 'wilsongrp.co.uk',
	score: 55,
	isWeak: true,
	reasons: ['noHttps' as const, 'notMobileFriendly' as const],
	checkedAt: '2026-12-01T10:00:00Z'
};

describe('isWebsitePitch', () => {
	it('flags a Prospect whose latest check is weak', () => {
		expect(isWebsitePitch('prospect', weakCheck)).toBe(true);
	});

	it('clears the flag once the lead moves off Prospect', () => {
		expect(isWebsitePitch('lead', weakCheck)).toBe(false);
		expect(isWebsitePitch('lost', weakCheck)).toBe(false);
	});

	it('does not flag a Prospect not yet checked', () => {
		expect(isWebsitePitch('prospect', null)).toBe(false);
	});
});

describe('isCheckDue', () => {
	it('is due when never checked or checked 90 days ago, not before', () => {
		expect(isCheckDue(null, new Date('2026-12-01'))).toBe(true);
		expect(isCheckDue(weakCheck, new Date('2027-01-01'))).toBe(false);
		expect(isCheckDue(weakCheck, new Date('2027-03-02'))).toBe(true);
	});
});

describe('describeWebsiteCheck', () => {
	it('gives the verdict, the score, the day and the reasons', () => {
		expect(describeWebsiteCheck(weakCheck)).toBe(
			'Website pitch: scored 55/100 on 1 Dec 2026 (No HTTPS, or its certificate fails; Not mobile friendly: no viewport set)'
		);
	});
});

describe('validateWebsiteCheck', () => {
	it('refuses a score out of range rather than clamping it', () => {
		expect(validateWebsiteCheck({ ...weakCheck, score: 120 })).toContain('from 0 to 100');
		expect(validateWebsiteCheck(weakCheck)).toBeNull();
	});
});
