import { reviewWeekQueryKey } from '$lib/data/phoneLines/reviewWeek';

/**
 * The organisation's own pages: what it is, the team's jobs across its products, its own documents, the mail sent to
 * its address, the mailboxes its Claude triages, the calls on its phone lines, its business profile, its domain and
 * its workflow map.
 */
export type OrganisationPage = 'overview' | 'task-management' | 'documents' | 'inbox' | 'mailboxes' | 'calls' | 'profile' | 'domain' | 'workflow-map';

export const organisationPages = {
	overview: 'overview',
	taskManagement: 'task-management',
	documents: 'documents',
	inbox: 'inbox',
	mailboxes: 'mailboxes',
	calls: 'calls',
	profile: 'profile',
	domain: 'domain',
	workflowMap: 'workflow-map'
} as const;

/** Where a page of the organisation lives: the overview at the organisation's own address, each other page beneath it. */
export function organisationHref(organisationId: string, page?: OrganisationPage): string {
	const overviewHref = `/organisations/${organisationId}`;
	if (page === undefined || page === organisationPages.overview) return overviewHref;
	return `${overviewHref}/${page}`;
}

/** What the Workflow map page's address can name: the station it opens with chosen. */
export const workflowMapQueryKeys = { station: 'station' } as const;

/** The organisation's Workflow map opened on one station, as a product's tab and the Domain page link to it. */
export function workflowMapStationHref(organisationId: string, stationKey: string): string {
	const workflowMapHref = organisationHref(organisationId, organisationPages.workflowMap);
	return `${workflowMapHref}?${workflowMapQueryKeys.station}=${encodeURIComponent(stationKey)}`;
}

/** The company's weekly call review, beneath its call log: the last full week, or the week starting on the Monday given. */
export function weeklyCallReviewHref(organisationId: string, monday?: string): string {
	const reviewHref = `${organisationHref(organisationId, organisationPages.calls)}/weekly`;
	if (monday === undefined) return reviewHref;
	return `${reviewHref}?${reviewWeekQueryKey}=${monday}`;
}

/** The messages callers left with the company's receptionist, beneath its call log. */
export function callerMessagesHref(organisationId: string): string {
	return `${organisationHref(organisationId, organisationPages.calls)}/messages`;
}

/** The company's calls sorted into normal and failed, beneath its call log. */
export function callFailuresHref(organisationId: string): string {
	return `${organisationHref(organisationId, organisationPages.calls)}/failures`;
}

/** One email in the company's Inbox. */
export function companyEmailHref(organisationId: string, emailId: string): string {
	return `${organisationHref(organisationId, organisationPages.inbox)}/${emailId}`;
}

/** A file one of the company's emails carried, opened through a ten-minute link. */
export function companyEmailAttachmentHref(organisationId: string, attachmentId: string): string {
	return `${organisationHref(organisationId, organisationPages.inbox)}/attachments/${attachmentId}`;
}
