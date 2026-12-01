import { describe, expect, it } from 'vitest';
import { newsTabKeys, storiesOnTab } from './newsTabs';
import { newsSources } from './newsStoryRules';

const stories = newsSources.map((source) => ({ source }));

describe('storiesOnTab', () => {
	it('shows every story on All', () => {
		expect(storiesOnTab(stories, newsTabKeys.all)).toHaveLength(newsSources.length);
	});

	it('puts gov.uk under Regulation, tenders under Tenders and Claude’s filings under From your Claude', () => {
		expect(storiesOnTab(stories, newsTabKeys.regulation)).toEqual([{ source: 'gov_uk' }]);
		expect(storiesOnTab(stories, newsTabKeys.tenders)).toEqual([{ source: 'tender' }]);
		expect(storiesOnTab(stories, newsTabKeys.fromClaude)).toEqual([{ source: 'filed_by_claude' }]);
	});

	it('puts the Gazette and Companies House together under Companies', () => {
		expect(storiesOnTab(stories, newsTabKeys.companies)).toEqual([{ source: 'gazette' }, { source: 'companies_house' }]);
	});
});
