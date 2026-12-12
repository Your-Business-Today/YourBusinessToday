import type { Tab } from '$lib/components/workspace/TabStrip.svelte';

export const deadlinesTabKeys = { calendar: 'calendar', register: 'register', breaches: 'breaches', privacyNotice: 'privacyNotice' } as const;

export type DeadlinesTabKey = (typeof deadlinesTabKeys)[keyof typeof deadlinesTabKeys];

/** The Deadlines pages, each a tab: the calendar of filing and payment dates, the renewals register, the breach log, then the privacy notice. */
export function deadlinesTabsOf(organisationId: string): Tab[] {
	const deadlinesHref = `/organisations/${organisationId}/deadlines`;
	return [
		{ key: deadlinesTabKeys.calendar, label: 'Calendar', count: null, href: deadlinesHref },
		{ key: deadlinesTabKeys.register, label: 'Register', count: null, href: `${deadlinesHref}/register` },
		{ key: deadlinesTabKeys.breaches, label: 'Breach log', count: null, href: `${deadlinesHref}/breaches` },
		{ key: deadlinesTabKeys.privacyNotice, label: 'Privacy notice', count: null, href: `${deadlinesHref}/privacy-notice` }
	];
}
