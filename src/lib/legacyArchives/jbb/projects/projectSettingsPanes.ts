import { archiveHref } from '../jbbArchiveSite';

/** The panes of a project's settings, as the portal's Project settings page laid them out. */
export const ProjectSettingsPanes = {
	details: 'details',
	retention: 'retention',
	contract: 'contract',
	correspondence: 'correspondence'
} as const;

export type ProjectSettingsPane = (typeof ProjectSettingsPanes)[keyof typeof ProjectSettingsPanes];

const paneLabels: Record<ProjectSettingsPane, string> = {
	details: 'Details',
	retention: 'Deposits, retentions & valuation',
	contract: 'Contract',
	correspondence: 'Correspondence'
};

const paneQuery = 'pane';

/** The pane an address asks for, the Details pane when it names none the page has. */
export function paneAskedFor(url: URL): ProjectSettingsPane {
	const asked = url.searchParams.get(paneQuery) ?? '';
	const panes: string[] = Object.values(ProjectSettingsPanes);
	return panes.includes(asked) ? (asked as ProjectSettingsPane) : ProjectSettingsPanes.details;
}

/** The tabs across the settings page, each opening its pane at its own address. */
export function settingsTabsOf(projectId: string) {
	const settingsPath = archiveHref(`/projects/${projectId}/settings`);
	return Object.values(ProjectSettingsPanes).map((pane) => ({
		key: pane,
		label: paneLabels[pane],
		count: null,
		href: `${settingsPath}?${paneQuery}=${pane}`
	}));
}
