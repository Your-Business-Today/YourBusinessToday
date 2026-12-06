import { describe, expect, it } from 'vitest';
import { describeRanked } from './rankFirmApproach';

describe('what a move at Ready to send says it did', () => {
	it('names the firm as people know it, not by its company number', () => {
		const ranked = { companyNumber: '06413795', name: 'WHITFIELD CIVIL ENGINEERING LIMITED', place: 67, readyCount: 67 };
		expect(describeRanked(ranked)).toBe('The email for WHITFIELD CIVIL ENGINEERING LIMITED is now at place 67 of 67 at Ready to send. Nothing was sent.');
	});
});
