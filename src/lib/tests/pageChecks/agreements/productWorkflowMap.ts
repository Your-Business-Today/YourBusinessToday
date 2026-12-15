import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpProjectId, projectHolding } from '../madeUp/madeUpProject';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { workflowMapTables } from '../madeUp/madeUpWorkflowMap';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const brainOn = { organisation_id: madeUpOrganisationId, module: 'business_brain', is_on: true };
const portalName = 'Harbour Lane Portal';

/** The made-up maps with every station done in the portal, or planned for it, naming the made-up project as its product. */
function mapsNamingThePortal(): MadeUpData {
	const tables = workflowMapTables();
	const stations = tables.workflow_map_stations.map((row) => (row.done_in === portalName ? { ...row, product_id: madeUpProjectId } : row));
	const mapTables = { ...tables, workflow_map_stations: stations, organisation_modules: [brainOn] };
	return madeUpTogether(deadlinesHolding({}), projectHolding([]), { tables: mapTables });
}

export const productWorkflowMapAgreement: PageAgreement = {
	route: '/projects/[projectId]/workflow-map',
	agreed:
		"A product's Workflow map tab: its organisation's map with the stations the product runs lit, those stations in a table, and the named workflows the product delivers with where each stands today, worked out from the map and never kept by hand.",
	visits: [
		{
			name: 'a portal that runs invoicing and is planned for quoting',
			address: `/projects/${madeUpProjectId}/workflow-map`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: mapsNamingThePortal,
			mustShow: [portalName, 'Raise the invoice', 'Workflows this product delivers', 'Enquiry to invoice', 'Part live: 1 of 4 stations live'],
			mustOffer: [],
			rowsAreOnlyRead: 'A map is drawn from what a Claude filed; its tables are read here and changed by filing the map again.'
		}
	]
};
