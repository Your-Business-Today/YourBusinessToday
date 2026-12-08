import { describe, expect, it } from 'vitest';
import { latestSkippedFirst, reasonInSkipNote, reasonInSuppression, skippedLine } from './firmSkip';
import { skippedReason } from '../approaches/approachRules';
import { nothingYet, type PipelineFacts } from './pipelineFacts';

const firmNumbered = (companyNumber: string): PipelineFacts => ({ companyNumber, pickedAt: '2026-12-01T09:00:00Z', hasEmail: true, ...nothingYet, isSuppressed: true });

describe('a skipped firm on the Pipeline', () => {
	it('says the day it was skipped and why', () => {
		expect(skippedLine({ skippedAt: '2026-12-08T18:00:00Z', why: 'Part of a national chain' })).toBe('Skipped 8 Dec 2026: Part of a national chain');
	});

	it('says when no reason was given', () => {
		expect(skippedLine({ skippedAt: '2026-12-08T18:00:00Z', why: '' })).toBe('Skipped 8 Dec 2026. No reason given.');
	});

	it('reads the reason out of the note the skip kept', () => {
		expect(reasonInSkipNote('Skipped: Head office decides')).toBe('Head office decides');
	});

	it('takes the suppression reason only when it says more than that the firm was skipped', () => {
		expect(reasonInSuppression(skippedReason)).toBe('');
		expect(reasonInSuppression('Opted out by reply')).toBe('Opted out by reply');
	});

	it('lists the latest skipped first, with a firm no skip was kept for last', () => {
		const skips = new Map([
			['A', { skippedAt: '2026-12-01T10:00:00Z', why: '' }],
			['B', { skippedAt: '2026-12-08T10:00:00Z', why: '' }]
		]);
		const ordered = latestSkippedFirst([firmNumbered('C'), firmNumbered('A'), firmNumbered('B')], skips);
		expect(ordered.map(({ companyNumber }) => companyNumber)).toEqual(['B', 'A', 'C']);
	});
});
