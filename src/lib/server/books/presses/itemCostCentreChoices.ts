import type { SupabaseClient } from '@supabase/supabase-js';
import type { ItemCostCentreChoices } from '$lib/data/books/presses/itemCostCentreChoices';
import { findCashflowItemCostCentres } from '../cashflowItemCostCentres';
import { findChartOfAccounts } from '../chartOfAccounts';
import { costCentreChoicesOf } from '../organisationBilling/billingChoices';

/** The cost centres in use and the one each forecast item is kept against; the layout has let the person into the books. */
export async function readItemCostCentreChoices(service: SupabaseClient, organisationId: string): Promise<ItemCostCentreChoices> {
	const [chart, costCentreOfItem] = await Promise.all([findChartOfAccounts(service, organisationId), findCashflowItemCostCentres(service, organisationId)]);
	return { costCentres: costCentreChoicesOf(chart), costCentreOfItem: Object.fromEntries(costCentreOfItem) };
}
