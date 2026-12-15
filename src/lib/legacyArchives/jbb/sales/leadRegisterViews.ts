import { archiveHref } from '../jbbArchiveSite';
import { LeadStages, stageLadder, stageMeaningOf, stageNameOf } from './leadStageWords';
import type { ArchivedLead } from './archivedLead';

/** The address's names for what the register shows. */
export const RegisterQueries = { stage: 'stage', strategy: 'strategy', search: 'search' } as const;

/** The view the register opens on: every lead still being worked. */
export const openView = 'open';

const stageKeys: Record<string, string> = Object.fromEntries(
	Object.entries(LeadStages).map(([name, stage]) => [stage, name.toLowerCase()])
);
const viewKeys = [openView, ...stageLadder.map((stage) => stageKeys[stage])];

/** The archive's address of the lead register. */
export const leadsHref = archiveHref('/sales/leads');

/** What the register's address asks it to show: a stage view, a strategy and the words searched. */
export function registerViewAskedFor(url: URL) {
	const asked = url.searchParams.get(RegisterQueries.stage) ?? '';
	return {
		view: viewKeys.includes(asked) ? asked : openView,
		strategyId: url.searchParams.get(RegisterQueries.strategy) ?? '',
		search: (url.searchParams.get(RegisterQueries.search) ?? '').trim()
	};
}

/** The leads newest captured first, as the register listed them. */
export function leadsInRegisterOrder(leads: ArchivedLead[]): ArchivedLead[] {
	return [...leads].sort((first, second) => Date.parse(second.capturedAt) - Date.parse(first.capturedAt));
}

/** Whether a lead is in a stage view: Open holds every lead still being worked. */
export function isInStageView(lead: ArchivedLead, view: string): boolean {
	if (view === openView) return lead.isOpen;
	return stageKeys[lead.stage] === view;
}

/** Whether a lead matches every word searched, in its reference, names, property, the work or email, as the portal's search did. */
export function matchesLeadSearch(lead: ArchivedLead, search: string): boolean {
	const searched = [lead.reference, lead.contactName, lead.companyName, lead.propertyAddress, lead.postcode, lead.summary, lead.contactEmail];
	const text = searched.join('\n').toLowerCase();
	return search.toLowerCase().split(/\s+/).filter(Boolean).every((word) => text.includes(word));
}

/** The stage chips over the register, each with how many leads it holds and the address that keeps the strategy and search. */
export function stageChipsOf(leads: ArchivedLead[], strategyId: string, search: string) {
	const openChip = { key: openView, label: 'Open', count: leads.filter(({ isOpen }) => isOpen).length };
	const stageChips = stageLadder.map((stage) => ({
		key: stageKeys[stage],
		label: stageNameOf(stage),
		title: stageMeaningOf(stage),
		count: leads.filter((lead) => lead.stage === stage).length
	}));
	return [openChip, ...stageChips].map((chip) => ({ ...chip, href: viewHrefOf(chip.key, strategyId, search) }));
}

function viewHrefOf(view: string, strategyId: string, search: string): string {
	const query = new URLSearchParams({ [RegisterQueries.stage]: view });
	if (strategyId !== '') query.set(RegisterQueries.strategy, strategyId);
	if (search !== '') query.set(RegisterQueries.search, search);
	return `${leadsHref}?${query}`;
}
