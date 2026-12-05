import { describe, expect, it } from 'vitest';
import { batchResearchPromptOf, firmsInOneBatch } from './batchResearchPrompt';
import { pipelineStages } from './pipelineStages';
import { researchPromptOf } from './researchPrompt';
import { researchTopicOrder, researchTopics } from '../prospectResearch/researchTopics';
import type { FirmCard } from './firmCard';

const rows = Array.from({ length: 12 }, (_, index) => ({ companyNumber: `0000000${index}`.slice(-8), name: `FIRM ${index} LTD`, stage: pipelineStages.researching, line: '0 of 5 found' }));
const card = {
	companyNumber: '04512966',
	name: 'ACTIVE CONNECT LTD',
	stage: pipelineStages.researching,
	line: '0 of 5 found',
	research: researchTopicOrder.map((topic) => ({ topic, kept: null })),
	people: [],
	linked: [],
	context: [],
	hasContextSinceEmail: false,
	history: [],
	leadHref: null,
	meetingHref: null,
	approach: null
} as Omit<FirmCard, 'route'>;

describe('the prompts the Pipeline hands to a Claude', () => {
	it('takes the first batch of Researching firms and no more', () => {
		const prompt = batchResearchPromptOf(rows);
		expect(prompt).toContain(`these ${firmsInOneBatch} firms`);
		expect(prompt).toContain('FIRM 9 LTD');
		expect(prompt).not.toContain('FIRM 10 LTD');
		expect(prompt).toContain('Do not write or send any email');
	});

	it('names each finding still to find and the searches to start from', () => {
		const prompt = researchPromptOf(card);
		expect(prompt).toContain(`(${researchTopics.whoDecides})`);
		expect(prompt).toContain('save_prospect_finding for 04512966');
		expect(prompt).toContain('https://www.google.com/search?q=%22Active%20Connect%22');
	});
});
