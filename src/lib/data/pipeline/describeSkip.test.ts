import { describe, expect, it } from 'vitest';
import { describeSkip } from './describeSkip';

describe('what a skip says it did', () => {
	it('names the firm as people know it, not by its company number', () => {
		const skipped = { companyNumber: '06413795', name: 'WHITFIELD CIVIL ENGINEERING LIMITED', draftsTakenOut: 0, isNoteKept: false };
		expect(describeSkip(skipped)).toBe('Skipped WHITFIELD CIVIL ENGINEERING LIMITED: it is off the Pipeline and is not researched or written to again.');
	});
});
