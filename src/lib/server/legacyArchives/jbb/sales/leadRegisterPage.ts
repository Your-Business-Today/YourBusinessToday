import type { SupabaseClient } from '@supabase/supabase-js';
import { isInStageView, leadsHref, matchesLeadSearch, registerViewAskedFor, stageChipsOf } from '$lib/legacyArchives/jbb/sales/leadRegisterViews';
import { leadFiguresOf } from '$lib/legacyArchives/jbb/sales/leadFigures';
import { leadsInRegisterOrder } from '$lib/legacyArchives/jbb/sales/archivedLead';
import { readArchivedLeads } from './salesTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The lead register: its four figures, its stage chips and the leads in the view, strategy and search the address asks for. */
export async function loadLeadRegister(supabase: SupabaseClient, archive: LegacyArchive | null, url: URL) {
	const asked = registerViewAskedFor(url);
	if (archive === null) return { ...asked, leadsHref, figures: [], chips: [], strategies: [], leads: [], leadCount: 0 };
	const { leads, strategies } = await readArchivedLeads(supabase, archive.id);
	const ofStrategy = leads.filter((lead) => asked.strategyId === '' || lead.strategyId === asked.strategyId);
	const searched = ofStrategy.filter((lead) => matchesLeadSearch(lead, asked.search));
	const shown = searched.filter((lead) => isInStageView(lead, asked.view));
	return {
		...asked,
		leadsHref,
		figures: leadFiguresOf(leads, archive.exportBuiltAt),
		chips: stageChipsOf(searched, asked.strategyId, asked.search),
		strategies,
		leads: leadsInRegisterOrder(shown),
		leadCount: leads.length
	};
}

/** The lead register as its page reads it. */
export type LeadRegisterPage = Awaited<ReturnType<typeof loadLeadRegister>>;
