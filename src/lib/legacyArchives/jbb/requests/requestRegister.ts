import { archiveHref } from '../jbbArchiveSite';
import type { ArchivedRequest } from './archivedRequest';
import { RequestKinds } from './requestWords';

/** The two registers of a project's requests, as the portal's tabs split them: its RFIs, and the requests kept from before RFIs. */
export const RequestRegisters = { rfis: 'rfis', general: 'general' } as const;

export type RequestRegister = (typeof RequestRegisters)[keyof typeof RequestRegisters];

const registerKinds: Record<RequestRegister, string> = { rfis: RequestKinds.rfi, general: RequestKinds.general };
const registerPaths: Record<RequestRegister, string> = { rfis: '/requests', general: '/requests/general' };

/** The words each register used: its tab, its search box and its line when it held nothing. */
export const registerWords: Record<RequestRegister, { tab: string; placeholder: string; empty: string }> = {
	rfis: { tab: 'RFIs', placeholder: 'Search text in RFIs…', empty: 'No RFIs recorded.' },
	general: { tab: 'Requests', placeholder: 'Search text in requests…', empty: 'No requests recorded.' }
};

/** The address of a project's register in the archive. */
export function registerHrefOf(projectId: string, register: RequestRegister): string {
	return archiveHref(`/projects/${projectId}${registerPaths[register]}`);
}

/** A request's own page in the archive, at the portal's address for it. */
export function requestHrefOf(request: ArchivedRequest): string {
	return archiveHref(`/projects/${request.projectId}/requests/view/${request.requestId}`);
}

/** The requests a register holds. */
export function requestsOfRegister<Request extends ArchivedRequest>(requests: Request[], register: RequestRegister): Request[] {
	return requests.filter((request) => request.kind === registerKinds[register]);
}

/** The line under the register's heading: how many RFIs, how many overdue and how many older requests. */
export function registerSummaryOf(requests: ArchivedRequest[]): string {
	const rfis = requestsOfRegister(requests, RequestRegisters.rfis);
	const overdueCount = rfis.filter((request) => request.isOverdue).length;
	const generalCount = requestsOfRegister(requests, RequestRegisters.general).length;
	return `${counted(rfis.length, 'RFI')} · ${overdueCount} overdue · ${counted(generalCount, 'legacy request')}`;
}

/** The two register tabs of a project, each with how many it holds. */
export function registerTabsOf(projectId: string, requests: ArchivedRequest[]) {
	return Object.values(RequestRegisters).map((register) => ({
		key: register,
		label: registerWords[register].tab,
		count: requestsOfRegister(requests, register).length,
		href: registerHrefOf(projectId, register)
	}));
}

/** A count with its noun, made plural past one. */
export function counted(count: number, noun: string): string {
	return `${count} ${noun}${count === 1 ? '' : 's'}`;
}
