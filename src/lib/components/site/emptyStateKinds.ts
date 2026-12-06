import type { LineIconKind } from './lineIcons';

export const emptyStateKinds = {
	nothingYet: 'nothingYet',
	nothingMatches: 'nothingMatches',
	couldNotLoad: 'couldNotLoad'
} as const;

export type EmptyStateKind = keyof typeof emptyStateKinds;

export const emptyStateTitles: Record<EmptyStateKind, string> = {
	nothingYet: '',
	nothingMatches: 'Nothing matches',
	couldNotLoad: 'This could not load'
};

export const emptyStateIcons: Record<Exclude<EmptyStateKind, 'couldNotLoad'>, LineIconKind> = {
	nothingYet: 'listChecks',
	nothingMatches: 'search'
};
