/**
 * The five things found about a picked firm before anyone writes to it, each from a page that can be opened again.
 * A draft is refused until all five are kept (James, 3 Dec 2026: "i feel like we are drafting emails without doing
 * enough research").
 */
export const researchTopics = {
	whatTheyDo: 'what_they_do',
	whoDecides: 'who_decides',
	theNumbers: 'the_numbers',
	inTheNews: 'in_the_news',
	howItRuns: 'how_it_runs'
} as const;

export type ResearchTopic = (typeof researchTopics)[keyof typeof researchTopics];

export const researchTopicOrder: ResearchTopic[] = Object.values(researchTopics);

export const researchTopicLabels: Record<ResearchTopic, string> = {
	[researchTopics.whatTheyDo]: 'What they do',
	[researchTopics.whoDecides]: 'Who decides',
	[researchTopics.theNumbers]: 'The numbers',
	[researchTopics.inTheNews]: 'In the news',
	[researchTopics.howItRuns]: 'How it runs, and what we would automate first'
};

/** Where each finding is read from, as the doctrine and the form both say it. */
export const researchTopicSources: Record<ResearchTopic, string> = {
	[researchTopics.whatTheyDo]: 'their own website: services, rooms, products, who their customers are',
	[researchTopics.whoDecides]: 'Companies House: the current directors, and which of them runs the firm day to day',
	[researchTopics.theNumbers]: 'the latest filed accounts: cash, staff, turnover where given, and the trend',
	[researchTopics.inTheNews]: 'press, awards and job adverts; when there is none, say so with the page searched',
	[researchTopics.howItRuns]: 'their pages read together: how work arrives and moves, and the one piece we would automate first'
};

/** A paragraph of an email that uses none of the findings: the greeting, how we do it, the sign-off. */
export const noFindingUsed = 'none';

export type ParagraphFinding = ResearchTopic | typeof noFindingUsed;

/** The column limits of prospect_research_findings (0314), stated once for the door, the form and the migration. */
export const researchLimits = { longestFinding: 1200, longestSourceUrl: 2000 } as const;

/** How many different findings must shape an email: fewer in a marked test round, whose other words are the same for every firm (Nigel, 23 Dec 2026). */
export const fewestFindingsUsed = { inAnyEmail: 2, inATestRound: 1 } as const;

export function isResearchTopic(value: string): value is ResearchTopic {
	return (researchTopicOrder as string[]).includes(value);
}

export function isParagraphFinding(value: string): value is ParagraphFinding {
	return value === noFindingUsed || isResearchTopic(value);
}
