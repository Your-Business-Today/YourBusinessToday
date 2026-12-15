import type { SupabaseClient } from '@supabase/supabase-js';
import { monthEnd, monthStart, type MonthKey } from '$lib/data/books/monthKey';
import type { ServiceKey } from '$lib/data/books/serviceCosts/registerServices';
import { serviceCostSourceLabels, type ServiceCost, type ServiceCostSource } from '$lib/data/books/serviceCosts/serviceCostRules';
import type { ServiceCostEntry } from '$lib/data/books/serviceCosts/serviceCostLines';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const serviceCostsTable = 'books_service_costs';

type ServiceCostRow = {
	service_key: ServiceKey;
	payer_organisation_id: string;
	billed_on: string;
	amount: number | string;
	source: ServiceCostSource;
	bill_reference: string;
};

const serviceCostColumns = 'service_key, payer_organisation_id, billed_on, amount, source, bill_reference';

const fromServiceCostRow = (row: ServiceCostRow): ServiceCostEntry => ({
	service: row.service_key,
	payerOrganisationId: row.payer_organisation_id,
	billedOn: row.billed_on,
	amount: Number(row.amount),
	readFrom: serviceCostSourceLabels[row.source],
	billReference: row.bill_reference
});

/** The bills kept on the register that fall in the month, the earliest first; none before 0465 has run. */
export async function findKeptServiceCosts(supabase: SupabaseClient, organisationId: string, month: MonthKey): Promise<ServiceCostEntry[]> {
	const inRegister = supabase.from(serviceCostsTable).select(serviceCostColumns).eq('organisation_id', organisationId);
	const inMonth = inRegister.gte('billed_on', monthStart(month)).lte('billed_on', monthEnd(month));
	const { data, error } = await inMonth.order('billed_on');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as ServiceCostRow[]).map(fromServiceCostRow);
}

/** Keeps a bill on the register, in place of the same bill kept before, so reading a month again is safe. */
export async function keepServiceCost(supabase: SupabaseClient, organisationId: string, cost: ServiceCost, accountId: string): Promise<void> {
	const row = {
		organisation_id: organisationId,
		service_key: cost.service,
		payer_organisation_id: cost.payerOrganisationId,
		billed_on: cost.billedOn,
		amount: cost.amount,
		source: cost.source,
		bill_reference: cost.billReference,
		recorded_by: accountId,
		recorded_at: new Date().toISOString()
	};
	const sameBill = 'organisation_id, service_key, payer_organisation_id, billed_on, bill_reference';
	const { error } = await supabase.from(serviceCostsTable).upsert(row, { onConflict: sameBill });
	if (error) throw error;
}
