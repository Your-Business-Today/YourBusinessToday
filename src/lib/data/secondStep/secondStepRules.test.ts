import { describe, expect, it } from 'vitest';
import { problemWithSecondStepCode } from './secondStepRules';

describe('a second-step code', () => {
	it('is six digits', () => {
		expect(problemWithSecondStepCode('042917')).toBeNull();
	});

	it.each(['', '12345', '1234567', '12a456', ' 123456'])('refuses %j', (code) => {
		expect(problemWithSecondStepCode(code)).toBe('The code is 6 digits.');
	});
});
