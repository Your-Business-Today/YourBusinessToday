import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedStrategyOf, strategiesInPortalOrder } from '$lib/legacyArchives/jbb/sales/salesStrategy';
import { newestCapturedFirst, strategyLeadOf } from '$lib/legacyArchives/jbb/sales/strategyLead';
import { strategyFunnelOf } from '$lib/legacyArchives/jbb/sales/strategyFunnel';
import { readFieldsOf } from '../progress/progressTables';
import { SalesTables } from './salesTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every strategy the portal kept, in its order, each with the funnel its own leads make. */
export async function readStrategiesIn(supabase: SupabaseClient, archive: LegacyArchive) {
	const [strategyRows, leadRows] = await readStrategyTablesIn(supabase, archive);
	const strategies = strategiesInPortalOrder(strategyRows.map(archivedStrategyOf));
	return strategies.map((strategy) => ({ strategy, funnel: strategyFunnelOf(leadsOf(leadRows, strategy.strategyId)) }));
}

/** One strategy with its funnel and the leads it found, newest first; none for no such strategy. */
export async function readStrategyIn(supabase: SupabaseClient, archive: LegacyArchive, strategyId: string) {
	const [strategyRows, leadRows] = await readStrategyTablesIn(supabase, archive);
	const strategyFields = strategyRows.find((fields) => fields.StrategyId === strategyId);
	if (strategyFields === undefined) return null;
	const leads = leadsOf(leadRows, strategyId);
	return { strategy: archivedStrategyOf(strategyFields), funnel: strategyFunnelOf(leads), leads: newestCapturedFirst(leads.map(strategyLeadOf)) };
}

function leadsOf(leadRows: Record<string, string>[], strategyId: string): Record<string, string>[] {
	return leadRows.filter((fields) => fields.StrategyId === strategyId);
}

function readStrategyTablesIn(supabase: SupabaseClient, archive: LegacyArchive) {
	return Promise.all([SalesTables.strategies, SalesTables.leads].map((table) => readFieldsOf(supabase, archive.id, table)));
}

/** One strategy's page as it reads it. */
export type StrategyPage = NonNullable<Awaited<ReturnType<typeof readStrategyIn>>>;
