import type { IdeaCategory } from './ideaRules';

/** An idea waiting on the Ideas page: less than a project, with no goals and no tasks. */
export type Idea = {
	id: string;
	summary: string;
	details: string;
	category: IdeaCategory;
	hadByName: string;
	projectId: string | null;
	createdAt: string;
};

/** What a person writes of an idea: everything else about it is kept by the site. */
export type IdeaDraft = Pick<Idea, 'summary' | 'details' | 'category'>;

/** An idea that was a project keeps that project for the day it is promoted. */
export function wasProject(idea: Pick<Idea, 'projectId'>): boolean {
	return idea.projectId !== null;
}

const longestOpening = 160;
const more = '…';

/** The opening of an idea's detailed information, for a list: its first line, and no more than fits a row. */
export function detailsOpening(details: string): string {
	const [firstLine = ''] = details.trim().split('\n');
	const isWhole = firstLine.length <= longestOpening && firstLine === details.trim();
	if (isWhole) return firstLine;
	return `${firstLine.slice(0, longestOpening).trimEnd()}${more}`;
}

/** How many of the ideas are in each category that has any, in the categories' own order. */
export function ideaCountsByCategory(ideas: Pick<Idea, 'category'>[], categories: readonly IdeaCategory[]): { category: IdeaCategory; count: number }[] {
	const counted = categories.map((category) => ({ category, count: ideas.filter((idea) => idea.category === category).length }));
	return counted.filter(({ count }) => count > 0);
}
