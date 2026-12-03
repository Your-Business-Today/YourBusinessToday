import { describe, expect, it } from 'vitest';
import { approachLimits } from '$lib/data/approaches/approachRules';
import { notAnApproachId, readApproachRedraft, readRedraftNote } from './validateApproachRedraft';

const approachId = '6f1c2b1e-1111-4222-8333-944455556666';
const body = 'Hello.\n\nYou hire rooms.\n\nThirty staff.';
const paragraphFindings = ['none', 'what_they_do', 'the_numbers'];
const wordingOf = (subject: string, text: string) => ({ subject, body: text, paragraphFindings });

describe('a redraft a Claude sends for one draft', () => {
	it('keeps the new wording for the draft named', () => {
		expect(readApproachRedraft(approachId, wordingOf('Room hire', body))).toEqual({ approachId, subject: 'Room hire', body, paragraphFindings });
	});

	it('refuses an id that is not a draft’s id', () => {
		expect(readApproachRedraft('00168412', wordingOf('Room hire', body))).toBe(notAnApproachId);
	});

	it('refuses an empty or overlong body rather than cutting it', () => {
		expect(readApproachRedraft(approachId, wordingOf('Room hire', ''))).toContain('body is needed');
		expect(readApproachRedraft(approachId, wordingOf('Room hire', 'a'.repeat(approachLimits.longestBody + 1)))).toContain(`at most ${approachLimits.longestBody}`);
	});
});

describe('the note a reviewer leaves with a Rerun', () => {
	it('may be left blank', () => {
		expect(readRedraftNote('  ')).toBeNull();
	});

	it('refuses a note longer than its column holds', () => {
		expect(readRedraftNote('a'.repeat(approachLimits.longestRedraftNote + 1))).toEqual({ refusal: expect.stringContaining(`at most ${approachLimits.longestRedraftNote}`) });
	});
});
