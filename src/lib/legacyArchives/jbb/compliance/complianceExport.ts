/** The export's rows the compliance register reads, each as its fields. */
export type ComplianceExport = {
	companies: Record<string, string>[];
	documents: Record<string, string>[];
	trades: Record<string, string>[];
	companyTrades: Record<string, string>[];
	workOrders: Record<string, string>[];
	projects: Record<string, string>[];
};

const releasedOrder = '1';
const finishedStages = new Set(['7', '9']);

/** Each company's trades, joined as the register wrote them: "Brickwork · Roofing". */
export function tradesByCompany(kept: Pick<ComplianceExport, 'trades' | 'companyTrades'>): Map<string, string> {
	const named = tradeNamesByCompany(kept);
	return new Map([...named].map(([companyId, names]) => [companyId, names.join(' · ')]));
}

/** Each company's trades by name, in the order they were given it, unnamed trades left out. */
export function tradeNamesByCompany(kept: Pick<ComplianceExport, 'trades' | 'companyTrades'>): Map<string, string[]> {
	const tradeNames = new Map(kept.trades.map((fields) => [fields.TradeId ?? '', fields.Name ?? '']));
	const named = new Map<string, string[]>();
	for (const link of kept.companyTrades) {
		const companyId = link.SubcontractorId ?? '';
		const tradeName = tradeNames.get(link.TradeId ?? '') ?? '';
		if (tradeName === '') continue;
		named.set(companyId, [...(named.get(companyId) ?? []), tradeName]);
	}
	return named;
}

/** Each company on site: the projects it held a released work order on that were neither completed nor concluded, A–Z. */
export function sitesByCompany(kept: ComplianceExport): Map<string, string[]> {
	const liveProjects = new Map(kept.projects.filter(isLive).map((fields) => [fields.ProjectId ?? '', fields.Name ?? '']));
	const sites = new Map<string, Set<string>>();
	for (const order of kept.workOrders.filter(isReleased)) {
		const projectName = liveProjects.get(order.ProjectId ?? '');
		if (projectName === undefined) continue;
		const companyId = order.SubcontractorId ?? '';
		const companySites = sites.get(companyId) ?? new Set<string>();
		sites.set(companyId, companySites.add(projectName));
	}
	return new Map([...sites].map(([companyId, names]) => [companyId, [...names].sort((one, other) => one.localeCompare(other))]));
}

function isLive(project: Record<string, string>): boolean {
	return !finishedStages.has(project.Stage ?? '');
}

function isReleased(order: Record<string, string>): boolean {
	return order.Status === releasedOrder && (order.SubcontractorId ?? '') !== '';
}
