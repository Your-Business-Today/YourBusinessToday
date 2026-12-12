import { describe, expect, it } from 'vitest';
import { detailsOpening, ideaCountsByCategory, wasProject } from './idea';
import { ideaCategories } from './ideaRules';

describe('the opening of an idea in a list', () => {
	it('is the whole of a short detail', () => {
		expect(detailsOpening('Two players, one lake.')).toBe('Two players, one lake.');
	});

	it('says there is more after the first line and after a long one', () => {
		expect(detailsOpening('Two players.\nOne lake.')).toBe('Two players.…');
		expect(detailsOpening('a'.repeat(400))).toBe(`${'a'.repeat(160)}…`);
	});
});

describe('ideas by category', () => {
	it('counts only the categories that hold an idea, in their own order', () => {
		const ideas = [{ category: 'service' as const }, { category: 'game' as const }, { category: 'service' as const }];
		expect(ideaCountsByCategory(ideas, ideaCategories)).toEqual([{ category: 'game', count: 1 }, { category: 'service', count: 2 }]);
	});
});

describe('an idea that was a project', () => {
	it('is one that still holds its project', () => {
		expect(wasProject({ projectId: 'a-project' })).toBe(true);
		expect(wasProject({ projectId: null })).toBe(false);
	});
});
