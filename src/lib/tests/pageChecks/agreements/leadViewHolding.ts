import { leadViewTables } from '../madeUp/madeUpLeadView';
import { madeUpClientId, portalBillingHolding } from '../madeUp/madeUpPortalBilling';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { clientOrganisationId, withClientMaps } from './workflowMaps';

/** A business with no portal built: its contact signed in, its organisation holding a brain and two maps, and its quote waiting on them. */
export function leadViewHolding(): MadeUpData {
	const withMaps = withClientMaps(portalBillingHolding(), madeUpClientId);
	return madeUpTogether(withMaps, { tables: leadViewTables(madeUpClientId, clientOrganisationId) });
}
