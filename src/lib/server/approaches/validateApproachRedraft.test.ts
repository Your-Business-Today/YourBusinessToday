import { describe, expect, it } from 'vitest';
import { approachLimits } from '$lib/data/approaches/approachRules';
import { notAnApproachId, readApproachRedraft } from './validateApproachRedraft';

const approachId = '6f1c2b1e-1111-4222-8333-944455556666';
const body = 'Hello.\n\nYou hire rooms.\n\nThirty staff.';
const paragraphFindings = ['none', 'what_they_do', 'the_numbers'];
const wordingOf = (subject: string, text: string) => ({ subject, body: text, paragraphFindings });

describe('a redraft a Claude sends for one draft', () => {
	it('keeps the new wording for the draft named', () => {
		expect(readApproachRedraft(approachId, wordingOf('Room hire', body))).toEqual({ approachId, subject: 'Room hire', body, paragraphFindings });
	});

	it('asks one finding of a rewrite in a marked test round, and two of any other', () => {
		const wording = { ...wordingOf('Room hire', body), paragraphFindings: ['none', 'what_they_do', 'none'] };
		expect(readApproachRedraft(approachId, wording, { round: 5, version: null })).toMatchObject(wording);
		expect(readApproachRedraft(approachId, wording)).toContain('at least 2 must');
	});

	it('refuses an id that is not a draft’s id', () => {
		expect(readApproachRedraft('00168412', wordingOf('Room hire', body))).toBe(notAnApproachId);
	});

	it('refuses an empty or overlong body rather than cutting it', () => {
		expect(readApproachRedraft(approachId, wordingOf('Room hire', ''))).toContain('body is needed');
		expect(readApproachRedraft(approachId, wordingOf('Room hire', 'a'.repeat(approachLimits.longestBody + 1)))).toContain(`at most ${approachLimits.longestBody}`);
	});
});
