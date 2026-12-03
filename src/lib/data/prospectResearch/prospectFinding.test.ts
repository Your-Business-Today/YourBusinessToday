import { describe, expect, it } from 'vitest';
import { findingsInOrder, isResearchComplete, missingTopics, nameTopics } from './prospectFinding';
import { researchTopicOrder, type ResearchTopic } from './researchTopics';

const findingOn = (topic: ResearchTopic) => ({ topic, finding: 'Found', sourceUrl: 'https://example.com', recordedAt: '2026-12-03T10:00:00Z' });

describe('a firm’s research', () => {
	it('names what is still missing, in order', () => {
		expect(missingTopics([findingOn('the_numbers')])).toEqual(['what_they_do', 'who_decides', 'in_the_news', 'how_it_runs']);
	});

	it('is complete with all five', () => {
		expect(isResearchComplete(researchTopicOrder.map(findingOn))).toBe(true);
		expect(isResearchComplete([findingOn('the_numbers')])).toBe(false);
	});

	it('lays the five out with the gaps', () => {
		expect(findingsInOrder([findingOn('in_the_news')]).map(({ kept }) => kept !== null)).toEqual([false, false, false, true, false]);
	});

	it('names topics for a sentence', () => {
		expect(nameTopics(['who_decides', 'in_the_news'])).toBe('Who decides and In the news');
		expect(nameTopics(['who_decides'])).toBe('Who decides');
	});
});
