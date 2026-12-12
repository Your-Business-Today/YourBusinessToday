import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChartPage, CostCentreRow } from '$lib/data/books/page/chartRows';
import type { BillingChoice } from '$lib/data/books/organisationBilling';
import { findBooksSettings } from './booksSettings';
import { findChartOfAccounts, type CostCentre } from './chartOfAccounts';
import { findProjectCostCentres } from './costCentreProjects';

const noProject = '';

/** The organisation's own projects by name, the ones a cost centre may be kept for. */
async function findOwnProjects(supabase: SupabaseClient, organisationId: string): Promise<BillingChoice[]> {
	const { data, error } = await supabase.from('projects').select('id, name').eq('organisation_id', organisationId).order('name');
	if (error !== null) throw error;
	return (data as { id: string; name: string }[]).map((project) => ({ id: project.id, label: project.name }));
}

/** The cost centre as listed, with the project kept for it found among the organisation's own. */
function costCentreRowOf(costCentre: CostCentre, projectIds: Map<string, string>, projects: BillingChoice[]): CostCentreRow {
	const projectId = projectIds.get(costCentre.id) ?? noProject;
	const projectName = projects.find((project) => project.id === projectId)?.label ?? noProject;
	return { ...costCentre, projectId, projectName };
}

/** The chart, cost centres and settings of the organisation's books; the layout has let the person in, so the service client reads them. */
export async function readChartPage(service: SupabaseClient, organisationId: string): Promise<ChartPage> {
	const [chart, settings, projects, centresByProject] = await Promise.all([
		findChartOfAccounts(service, organisationId),
		findBooksSettings(service, organisationId),
		findOwnProjects(service, organisationId),
		findProjectCostCentres(service, organisationId)
	]);
	const projectIds = new Map([...centresByProject].map(([projectId, costCentreId]) => [costCentreId, projectId]));
	const costCentres = chart.costCentres.map((costCentre) => costCentreRowOf(costCentre, projectIds, projects));
	return { accounts: chart.accounts, costCentres, settings, projects };
}
