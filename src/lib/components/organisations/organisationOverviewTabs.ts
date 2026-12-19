import type { Tab } from '$lib/components/workspace/TabStrip.svelte';
import { countShownOnTab } from '$lib/components/workspace/countShownOnTab';

/**
 * A tab of an organisation's Overview: its people, its details as a client, its modules, its directors, its billing,
 * its receptionist minutes and its data to export.
 */
export type OrganisationOverviewTab = 'people' | 'details' | 'modules' | 'directors' | 'billing' | 'minutes' | 'data';

export const organisationOverviewTabs = {
	people: 'people',
	details: 'details',
	modules: 'modules',
	directors: 'directors',
	billing: 'billing',
	minutes: 'minutes',
	data: 'data'
} as const;

/** What the Overview knows of an organisation that decides its tabs and their counts. */
export type OverviewTabFacts = {
	memberCount: number;
	switchedOnModuleCount: number;
	hasModulesTab: boolean;
	directorCount: number | null;
	billingScheduleCount: number | null;
	hasMinutesTab: boolean;
	exportCount: number | null;
};

/**
 * The Overview's tabs, People first; Modules only for someone who can see one, Directors only with a boardroom, and
 * Billing only to Your Business Today's staff on a client organisation, Minutes, its receptionist minutes, to staff and
 * whoever manages it, and Your data to whoever manages it.
 */
export function organisationOverviewTabsFor(facts: OverviewTabFacts): Tab[] {
	const tabs: Tab[] = [
		{ key: organisationOverviewTabs.people, label: 'People', count: countShownOnTab(facts.memberCount) },
		{ key: organisationOverviewTabs.details, label: 'Details', count: null }
	];
	if (facts.hasModulesTab)
		tabs.push({ key: organisationOverviewTabs.modules, label: 'Modules', count: countShownOnTab(facts.switchedOnModuleCount) });
	if (facts.directorCount !== null)
		tabs.push({ key: organisationOverviewTabs.directors, label: 'Directors', count: countShownOnTab(facts.directorCount) });
	if (facts.billingScheduleCount !== null)
		tabs.push({ key: organisationOverviewTabs.billing, label: 'Billing', count: countShownOnTab(facts.billingScheduleCount) });
	if (facts.hasMinutesTab) tabs.push({ key: organisationOverviewTabs.minutes, label: 'Minutes', count: null });
	if (facts.exportCount !== null)
		tabs.push({ key: organisationOverviewTabs.data, label: 'Your data', count: countShownOnTab(facts.exportCount) });
	return tabs;
}
