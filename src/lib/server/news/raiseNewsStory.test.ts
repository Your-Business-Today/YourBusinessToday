import { describe, expect, it, vi } from 'vitest';
import { storyRaiseDetails } from './raiseNewsStory';
import type { NewsStory } from '$lib/data/news/newsStoryRules';

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));

const story: NewsStory = {
	id: '11111111-1111-4111-8111-111111111111',
	source: 'gov_uk',
	headline: 'New guidance on fire doors in high rise flats',
	link: 'https://www.gov.uk/guidance/fire-doors',
	publishedOn: '2026-11-30',
	watchedThingId: null,
	matchReason: 'regulator: building-safety-regulator',
	note: '',
	filedAt: '2026-11-30T22:00:00Z'
};

describe('storyRaiseDetails', () => {
	it('carries the story’s link first, then where it came from and why it matched', () => {
		const details = storyRaiseDetails(story);
		expect(details.startsWith(story.link)).toBe(true);
		expect(details).toContain('gov.uk: New guidance on fire doors in high rise flats');
		expect(details).toContain('Why it matched: regulator: building-safety-regulator');
	});

	it('leaves out the lines a story has nothing for', () => {
		const details = storyRaiseDetails({ ...story, matchReason: '' });
		expect(details).not.toContain('Why it matched');
	});
});
