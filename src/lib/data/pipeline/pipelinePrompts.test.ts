import { describe, expect, it } from 'vitest';
import { batchResearchPromptOf, firmsInOneBatch } from './batchResearchPrompt';
import { pipelineStages } from './pipelineStages';
import { researchPromptOf } from './researchPrompt';
import { summaryPromptOf } from '../prospectSummary/summaryPrompt';
import { researchTopicOrder, researchTopics } from '../prospectResearch/researchTopics';
import type { FirmCard } from './firmCard';

const rows = Array.from({ length: 12 }, (_, index) => ({ companyNumber: `0000000${index}`.slice(-8), name: `FIRM ${index} LTD`, stage: pipelineStages.researching, line: '0 of 5 found', pickedFrom: '', fit: null, ranking: null }));
const card = {
	companyNumber: '04512966',
	name: 'ACTIVE CONNECT LTD',
	stage: pipelineStages.researching,
	line: '0 of 5 found',
	whyPicked: 'Picked 3 Dec 2026 from Kingston, KT1: £786k cash at bank and 26 staff on its accounts to 31 Aug 2025.',
	financials: { cash: 786000, netAssets: null, currentAssets: null, creditors: null, averageEmployees: 26, accountsMadeUpTo: '2025-08-31', incorporatedOn: '2002-08-16', sicCodes: ['43210'] },
	summary: null,
	research: researchTopicOrder.map((topic) => ({ topic, kept: null })),
	people: [],
	linked: [],
	context: [],
	hasContextSinceEmail: false,
	history: [],
	changes: [],
	leadHref: null,
	meetingHref: null,
	approach: null,
	picture: null,
	testLabel: { round: null, version: null },
	followUps: [], discussion: []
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

	it('gives a Claude the firm’s figures and says its summary is still to keep', () => {
		const prompt = researchPromptOf(card);
		expect(prompt).toContain('Cash at bank £786k');
		expect(prompt).toContain('Its summary: not kept yet');
	});

	it('asks for every firm named to be summed up in the same points, and no email', () => {
		const prompt = summaryPromptOf([card, { companyNumber: '07035347', name: '7DOTS LIMITED' }]);
		expect(prompt).toContain('these 2 firms');
		expect(prompt).toContain('save_prospect_summary');
		expect(prompt).toContain('- 7DOTS LIMITED (07035347)');
		expect(prompt).toContain('Do not write or send any email');
	});
});
