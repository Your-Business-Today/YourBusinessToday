import { describe, expect, it } from 'vitest';
import { describeTestLabel, validateApproachTestLabel } from './approachTestLabel';

describe('a test round and version typed for an approach', () => {
	it('is kept trimmed, and blank leaves either off', () => {
		expect(validateApproachTestLabel(' 3 ', ' C1 ')).toEqual({ round: 3, version: 'C1' });
		expect(validateApproachTestLabel('', 'C2')).toEqual({ round: null, version: 'C2' });
		expect(validateApproachTestLabel('4', '  ')).toEqual({ round: 4, version: null });
	});

	it('refuses a round that is not a whole number from 1 to 999', () => {
		expect(validateApproachTestLabel('0', 'C1')).toContain('round must be a whole number');
		expect(validateApproachTestLabel('2.5', 'C1')).toContain('round must be a whole number');
		expect(validateApproachTestLabel('1000', 'C1')).toContain('round must be a whole number');
		expect(validateApproachTestLabel('three', 'C1')).toContain('round must be a whole number');
	});

	it('refuses a version longer than its column', () => {
		expect(validateApproachTestLabel('1', 'x'.repeat(21))).toContain('at most 20 characters');
	});
});

describe('a test label as a person reads it', () => {
	it('names the round and the version it has', () => {
		expect(describeTestLabel({ round: 3, version: 'C1' })).toBe('Round 3, C1');
		expect(describeTestLabel({ round: 3, version: null })).toBe('Round 3');
		expect(describeTestLabel({ round: null, version: 'C1' })).toBe('C1');
		expect(describeTestLabel({ round: null, version: null })).toBe('');
	});
});
