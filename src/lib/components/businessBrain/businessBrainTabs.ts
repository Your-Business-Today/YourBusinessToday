import { countShownOnTab } from '$lib/components/workspace/countShownOnTab';
import { tabNamedIn } from '$lib/components/workspace/tabOfAddress';
import type { Tab } from '$lib/components/workspace/TabStrip.svelte';

export const businessBrainTabKeys = { brain: 'brain', pages: 'pages', files: 'files', check: 'check' } as const;

export type BusinessBrainTabKey = (typeof businessBrainTabKeys)[keyof typeof businessBrainTabKeys];

/** How many of each the brain holds, as its tabs count them. */
export type BusinessBrainCounts = { pageCount: number; fileCount: number; openCandidateCount: number };

const tabQueryKey = 'tab';
const everyTabKey: BusinessBrainTabKey[] = Object.values(businessBrainTabKeys);

/** The tab the address names; the drawn brain when it names none or one the page does not have. */
export function businessBrainTabOf(address: URL): BusinessBrainTabKey {
	return tabNamedIn(address, tabQueryKey, everyTabKey, businessBrainTabKeys.brain);
}

/** The drawn brain first, then Pages and Files, each counting what it holds, then Check counting what is open. */
export function businessBrainTabsFor(counts: BusinessBrainCounts): Tab[] {
	const tab = (key: BusinessBrainTabKey, label: string, count: number | null) => ({
		key,
		label,
		count: countShownOnTab(count),
		href: `?${tabQueryKey}=${key}`
	});
	const uncounted = null;
	return [
		tab(businessBrainTabKeys.brain, 'Brain', uncounted),
		tab(businessBrainTabKeys.pages, 'Pages', counts.pageCount),
		tab(businessBrainTabKeys.files, 'Files', counts.fileCount),
		tab(businessBrainTabKeys.check, 'Check', counts.openCandidateCount)
	];
}
