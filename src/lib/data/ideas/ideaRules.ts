/** The longest each written field of an idea may be, as its column allows. */
export const ideaLimits = { longestSummary: 200, longestDetails: 10000, longestName: 200 } as const;

/** The kinds of software an idea can be, as the category column allows. */
export const ideaCategories = ['game', 'service', 'app', 'website', 'portal', 'tool', 'other'] as const;

export type IdeaCategory = (typeof ideaCategories)[number];

export const ideaCategoryLabels: Record<IdeaCategory, string> = {
	game: 'Game',
	service: 'Service',
	app: 'App',
	website: 'Website',
	portal: 'Portal',
	tool: 'Tool',
	other: 'Other'
};

export function isIdeaCategory(value: unknown): value is IdeaCategory {
	return ideaCategories.some((category) => category === value);
}
