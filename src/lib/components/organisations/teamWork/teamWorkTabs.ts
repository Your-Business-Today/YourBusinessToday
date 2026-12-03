import type { Tab } from '$lib/components/workspace/TabStrip.svelte';
import { countShownOnTab } from '$lib/components/workspace/countShownOnTab';
import { teamWorkAcross, type TeamWorkGroup, type TeamWorkItem } from '$lib/data/organisationTeamWork';

/** The Tasks page's first tab: everything open together. */
export const everyDepartmentTab = 'all';

const everyDepartmentLabel = 'All';

/** The Tasks page's tabs: everything open first, then a tab for each area, each counting what it holds. */
export function teamWorkTabsFor(groups: TeamWorkGroup[]): Tab[] {
	const everyJob = teamWorkAcross(groups);
	const areaTabs = groups.map(({ area, label, items }) => ({
		key: area,
		label,
		count: countShownOnTab(items.length)
	}));
	return [{ key: everyDepartmentTab, label: everyDepartmentLabel, count: countShownOnTab(everyJob.length) }, ...areaTabs];
}

/** The items a tab lists: its area's, or every area's on the first tab. */
export function teamWorkOnTab(groups: TeamWorkGroup[], tabKey: string): TeamWorkItem[] {
	const group = groups.find(({ area }) => area === tabKey);
	return group?.items ?? teamWorkAcross(groups);
}
