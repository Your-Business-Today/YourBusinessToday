import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedLeadOf } from '$lib/legacyArchives/jbb/sales/archivedLead';
import { readFieldsOf } from '../progress/progressTables';

/** The export's tables the lead, estimate and pipeline pages read, by the names the portal's export gave them. */
export const LeadTables = {
	leads: 'Leads',
	activities: 'LeadActivities',
	estimates: 'LeadEstimates',
	estimateLines: 'LeadEstimateLines',
	proposals: 'SalesProposals',
	strategies: 'SalesStrategies'
} as const;

/** Every lead the export kept, each found by the strategy it names. */
export async function readArchivedLeads(supabase: SupabaseClient, archiveId: string) {
	const [leadRows, strategyRows] = await Promise.all([
		readFieldsOf(supabase, archiveId, LeadTables.leads),
		readFieldsOf(supabase, archiveId, LeadTables.strategies)
	]);
	const strategyNames = new Map(strategyRows.map((fields) => [fields.StrategyId ?? '', fields.Name ?? '']));
	const strategies = strategyRows.map((fields) => ({ strategyId: fields.StrategyId ?? '', name: fields.Name ?? '' }));
	return { leads: leadRowsOf(leadRows, strategyNames), strategies };
}

/** The rows of one of the export's tables that belong to one lead. */
export async function readRowsOfLead(supabase: SupabaseClient, archiveId: string, tableName: string, leadId: string) {
	const rows = await readFieldsOf(supabase, archiveId, tableName);
	return rows.filter((fields) => fields.LeadId === leadId);
}

function leadRowsOf(leadRows: Record<string, string>[], strategyNames: Map<string, string>) {
	return leadRows.map((fields) => archivedLeadOf(fields, strategyNames));
}
