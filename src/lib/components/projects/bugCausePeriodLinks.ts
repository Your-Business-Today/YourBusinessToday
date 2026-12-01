import { boardTabs } from '$lib/data/boardTab';
import { bugCausePeriodLabels, bugCausePeriodOrder, bugCausePeriodQueryKey } from '$lib/data/bugCausePeriod';
import { boardQueryKeys, projectHref } from './projectAddresses';
import type { Tab } from '$lib/components/workspace/TabStrip.svelte';

/** The periods the Bugs tab counts bugs by cause over, each a link to the tab counting that period. */
export function bugCausePeriodLinks(projectId: string): Tab[] {
	const bugsTabHref = `${projectHref(projectId)}?${boardQueryKeys.department}=${boardTabs.bugs}`;
	return bugCausePeriodOrder.map((period) => ({
		key: period,
		label: bugCausePeriodLabels[period],
		count: null,
		href: `${bugsTabHref}&${bugCausePeriodQueryKey}=${period}`
	}));
}
