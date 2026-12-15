import { organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
import type { FrameGroupKey, FrameLink } from './frameGroups';
import type { LineIconKind } from '$lib/components/site/lineIcons';
import type { OrganisationModule } from '$lib/data/organisationModules';
import { framePageLabels } from './framePageLabels';

/** Where a module's page sits in the side bar, what it is called inside its folder, and the icon it is drawn with. */
type ModuleFolder = { group: FrameGroupKey; label: string; icon: LineIconKind };

export { framePageLabels };

const moduleFolders: Record<OrganisationModule, ModuleFolder> = {
	books: { group: 'accounts', label: framePageLabels.reports, icon: 'chartColumn' },
	sales: { group: 'sales', label: 'Prospecting', icon: 'compass' },
	business_brain: { group: 'knowledge', label: 'Your Business Brain', icon: 'brain' },
	brand: { group: 'more', label: 'Brand', icon: 'swatchBook' },
	boardroom: { group: 'more', label: 'Boardroom', icon: 'presentation' },
	news: { group: 'more', label: 'Business News', icon: 'newspaper' },
	chat: { group: 'more', label: 'Chat', icon: 'messagesSquare' },
	deadlines: { group: 'more', label: 'Deadlines', icon: 'calendar' },
	staff: { group: 'more', label: 'Staff', icon: 'users' }
};

/** A page a module keeps beneath its own, listed after it in the same folder. */
type ModuleSubpage = { segment: string; label: string; icon: LineIconKind };

const moduleSubpages: Partial<Record<OrganisationModule, ModuleSubpage[]>> = {
	books: [
		{ segment: 'reports', label: framePageLabels.everyReport, icon: 'fileText' },
		{ segment: 'invoices', label: framePageLabels.invoices, icon: 'fileText' },
		{ segment: 'aged-debts', label: framePageLabels.agedDebts, icon: 'handshake' },
		{ segment: 'chases', label: framePageLabels.chases, icon: 'phone' },
		{ segment: 'costs', label: framePageLabels.costs, icon: 'receipt' },
		{ segment: 'margins', label: framePageLabels.margins, icon: 'chartColumn' },
		{ segment: 'suppliers', label: framePageLabels.suppliers, icon: 'users' },
		{ segment: 'payables', label: framePageLabels.payables, icon: 'creditCard' },
		{ segment: 'pay-runs', label: framePageLabels.payRuns, icon: 'listChecks' },
		{ segment: 'vat', label: framePageLabels.vatReturns, icon: 'fileText' },
		{ segment: 'cis', label: framePageLabels.cisReturns, icon: 'fileText' },
		{ segment: 'service-costs', label: framePageLabels.serviceCosts, icon: 'receipt' },
		{ segment: 'bank', label: framePageLabels.bank, icon: 'landmark' },
		{ segment: 'loans', label: framePageLabels.loans, icon: 'handCoins' },
		{ segment: 'cashflow', label: framePageLabels.cashflow, icon: 'trendingUp' },
		{ segment: 'approvals', label: framePageLabels.approvals, icon: 'shield' },
		{ segment: 'chart', label: framePageLabels.chart, icon: 'bookOpen' }
	],
	sales: [{ segment: 'quotes', label: framePageLabels.quotes, icon: 'fileText' }]
};

const domainFolder: ModuleFolder = { group: 'knowledge', label: framePageLabels.domain, icon: 'network' };
const workflowMapFolder: ModuleFolder = { group: 'knowledge', label: framePageLabels.workflowMap, icon: 'route' };
const domainKeeper: OrganisationModule = 'business_brain';

const salesModule: OrganisationModule = 'sales';

/** Whether the side bar's module links hold the Sales module's own page, which it lists only where Sales is switched on. */
export function holdsSalesModule(moduleLinks: FrameLink[]): boolean {
	const { group } = moduleFolders[salesModule];
	return moduleLinks.some((link) => link.group === group);
}

/** The module pages the side bar lists: all but Sales's own, since its folder opens straight onto the journey's steps. */
export function listedModuleLinks(moduleLinks: FrameLink[]): FrameLink[] {
	const { group, label } = moduleFolders[salesModule];
	return moduleLinks.filter((link) => link.group !== group || link.label !== label);
}

/** A module's page as the side bar lists it, in its folder. */
export function moduleFrameLink(module: OrganisationModule, href: string): FrameLink {
	return { href, ...moduleFolders[module] };
}

/** A module's page and the pages it keeps beneath it, as the side bar lists them, in its folder. */
export function moduleFrameLinks(module: OrganisationModule, href: string): FrameLink[] {
	const { group } = moduleFolders[module];
	const subpages = moduleSubpages[module] ?? [];
	const subpageLinks = subpages.map(({ segment, label, icon }) => ({ href: `${href}/${segment}`, label, icon, group }));
	return [moduleFrameLink(module, href), ...subpageLinks];
}

/** The organisation's domain as the side bar lists it: under Knowledge, beside the brain that keeps it. */
export function domainFrameLink(organisationId: string): FrameLink {
	return { href: organisationHref(organisationId, organisationPages.domain), ...domainFolder };
}

/** The organisation's workflow map as the side bar lists it: under Knowledge, after its domain. */
export function workflowMapFrameLink(organisationId: string): FrameLink {
	return { href: organisationHref(organisationId, organisationPages.workflowMap), ...workflowMapFolder };
}

/** The domain is kept in Your Business Brain, so its page and the workflow map's are listed only where the brain's is. */
export function keepsTheDomain(module: OrganisationModule): boolean {
	return module === domainKeeper;
}
