import { describe, expect, it } from 'vitest';
import { ideaLimits } from './ideaRules';
import { validateIdea } from './validateIdea';

const written = { summary: '  A racing game for bait boats ', details: 'Two players, one lake.', category: 'game' };

describe('an idea as written', () => {
	it('is kept as written, trimmed', () => {
		expect(validateIdea(written)).toEqual({ summary: 'A racing game for bait boats', details: 'Two players, one lake.', category: 'game' });
	});

	it('may leave its details out', () => {
		expect(validateIdea({ summary: 'A racing game', category: 'game' })).toMatchObject({ details: '' });
	});

	it('is refused with no summary, or one longer than its column, never cut to fit', () => {
		expect(validateIdea({ ...written, summary: ' ' })).toContain('summary is between 1 and');
		expect(validateIdea({ ...written, summary: 'a'.repeat(ideaLimits.longestSummary + 1) })).toContain('summary is between 1 and');
	});

	it('is refused when its summary runs over a line', () => {
		expect(validateIdea({ ...written, summary: 'A racing game\nfor bait boats' })).toContain('summary is one line');
	});

	it('is refused when its details are longer than their column', () => {
		expect(validateIdea({ ...written, details: 'a'.repeat(ideaLimits.longestDetails + 1) })).toContain('details is at most');
	});

	it('is refused in a category the column does not allow', () => {
		expect(validateIdea({ ...written, category: 'boardgame' })).toContain('category must be one of game, service');
	});
});
