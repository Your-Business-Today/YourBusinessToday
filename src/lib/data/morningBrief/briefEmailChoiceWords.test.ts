import { describe, expect, it } from 'vitest';
import { whyNoBriefAt } from './briefSendingTime';
import { validateBriefEmailChoice } from './briefEmailChoiceWords';

describe('the choice to get the brief by email', () => {
	it.each([
		[true, true],
		[false, false],
		['true', true],
		['false', false],
		['yes', null],
		[undefined, null],
		[1, null]
	])('reads %s as %s', (answer, expected) => {
		expect(validateBriefEmailChoice(answer)).toBe(expected);
	});
});

describe('when the brief is sent', () => {
	it('sends nothing before seven on a UK clock, in winter and in summer', () => {
		expect(whyNoBriefAt(new Date('2026-12-16T06:10:00Z'))).not.toBeNull();
		expect(whyNoBriefAt(new Date('2026-07-16T05:50:00Z'))).not.toBeNull();
	});

	it('sends from seven on a UK clock', () => {
		expect(whyNoBriefAt(new Date('2026-12-16T07:10:00Z'))).toBeNull();
		expect(whyNoBriefAt(new Date('2026-07-16T06:10:00Z'))).toBeNull();
	});
});
