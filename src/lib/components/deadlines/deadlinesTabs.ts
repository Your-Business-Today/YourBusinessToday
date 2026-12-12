import type { Tab } from '$lib/components/workspace/TabStrip.svelte';

export const deadlinesTabKeys = { calendar: 'calendar', register: 'register' } as const;

export type DeadlinesTabKey = (typeof deadlinesTabKeys)[keyof typeof deadlinesTabKeys];

/** The Deadlines pages, each a tab: the calendar of filing and payment dates, then the renewals register. */
export function deadlinesTabsOf(organisationId: string): Tab[] {
	const deadlinesHref = `/organisations/${organisationId}/deadlines`;
	return [
		{ key: deadlinesTabKeys.calendar, label: 'Calendar', count: null, href: deadlinesHref },
		{ key: deadlinesTabKeys.register, label: 'Register', count: null, href: `${deadlinesHref}/register` }
	];
}
