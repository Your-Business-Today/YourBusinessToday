import { projectErrorStatuses, type ProjectErrorStatus } from './projectErrorRules';

/** One line of a project's error log: every report of the same failure in the same place, counted together. */
export type ProjectError = {
	id: string;
	projectId: string;
	whatFailed: string;
	whereFailed: string;
	release: string;
	signedInRole: string;
	occurrenceCount: number;
	firstSeenAt: string;
	lastSeenAt: string;
	status: ProjectErrorStatus;
	resolvedAt: string | null;
};

/** What a project's own system reports of one failure. */
export type ErrorReport = Pick<ProjectError, 'whatFailed' | 'whereFailed' | 'release' | 'signedInRole'> & { occurredAt: string };

/** The open errors first, then the resolved, each the most recently seen first. */
export function errorLogOrder(errors: ProjectError[]): ProjectError[] {
	const byLastSeen = [...errors].sort((first, second) => second.lastSeenAt.localeCompare(first.lastSeenAt));
	const open = byLastSeen.filter((error) => error.status === projectErrorStatuses.open);
	const resolved = byLastSeen.filter((error) => error.status === projectErrorStatuses.resolved);
	return [...open, ...resolved];
}

const onlyOnce = 1;

/** How many times an error was reported, in words. */
export function timesLabel(occurrenceCount: number): string {
	return occurrenceCount === onlyOnce ? 'once' : `${occurrenceCount} times`;
}
