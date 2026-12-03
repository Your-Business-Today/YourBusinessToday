import type { SupabaseClient } from '@supabase/supabase-js';
import { pickedListings, type PickedListing } from '$lib/data/pickedProspects/pickedListing';
import { pickedProspectColumns, parsePickedProspectRow, type PickedProspectRow } from './pickedProspectRecord';

const pickedTable = 'picked_prospects';

/** Adds the rows not picked already; a firm picked before keeps the figures and the email it has. */
export async function insertPickedProspects(supabase: SupabaseClient, rows: Record<string, unknown>[]): Promise<void> {
	if (rows.length === 0) return;
	const { error } = await supabase.from(pickedTable).upsert(rows, { onConflict: 'company_number', ignoreDuplicates: true });
	if (error) throw error;
}

/** How many firms have ever been picked: a firm is picked once, so the count only grows. */
export async function countPickedProspects(supabase: SupabaseClient): Promise<number> {
	const { count, error } = await supabase.from(pickedTable).select('company_number', { count: 'exact', head: true });
	if (error) throw error;
	return count ?? 0;
}

export async function getPickedProspect(supabase: SupabaseClient, companyNumber: string): Promise<PickedProspectRow | null> {
	const { data, error } = await supabase.from(pickedTable).select(pickedProspectColumns).eq('company_number', companyNumber).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePickedProspectRow(data);
}

const readyToApproachView = 'picked_prospects_ready_to_approach';
const needingResearchView = 'picked_prospects_needing_research';

/**
 * The firms picked, the newest first; or, the longest waiting first, those nobody has looked for an email for yet,
 * those not yet sent an approach whose five findings are not all kept, or those researched, with an email, never approached
 * and not asked to be left alone.
 */
export async function readPickedRows(supabase: SupabaseClient, listing: PickedListing, most: number): Promise<PickedProspectRow[]> {
	const { data, error } = await pickedQuery(supabase, listing).limit(most);
	if (error) throw error;
	return data.map(parsePickedProspectRow);
}

type PickedQueryBuilder = (supabase: SupabaseClient) => ReturnType<typeof allPicked>;

function allPicked(supabase: SupabaseClient) {
	return supabase.from(pickedTable).select(pickedProspectColumns).order('picked_at', { ascending: false });
}

const pickedQueries: Record<PickedListing, PickedQueryBuilder> = {
	[pickedListings.all]: allPicked,
	[pickedListings.needingEmail]: (supabase) => supabase.from(pickedTable).select(pickedProspectColumns).is('email_searched_at', null).order('picked_at'),
	[pickedListings.needingResearch]: (supabase) => supabase.from(needingResearchView).select(pickedProspectColumns).order('picked_at'),
	[pickedListings.readyToApproach]: (supabase) => supabase.from(readyToApproachView).select(pickedProspectColumns).order('picked_at')
};

function pickedQuery(supabase: SupabaseClient, listing: PickedListing) {
	return pickedQueries[listing](supabase);
}

/** The picked firm, when it is researched, has an email, has never been approached and has not asked to be left alone; otherwise null. */
export async function getReadyToApproach(supabase: SupabaseClient, companyNumber: string): Promise<PickedProspectRow | null> {
	const { data, error } = await supabase.from(readyToApproachView).select(pickedProspectColumns).eq('company_number', companyNumber).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePickedProspectRow(data);
}

/** Which of the firms named are waiting for an approach: an email kept, never drafted for, not asked to be left alone. */
export async function readReadyToApproachNumbers(supabase: SupabaseClient, companyNumbers: string[]): Promise<Set<string>> {
	if (companyNumbers.length === 0) return new Set();
	const { data, error } = await supabase.from(readyToApproachView).select('company_number').in('company_number', companyNumbers);
	if (error) throw error;
	return new Set(data.map((row) => row.company_number as string));
}

export type EmailFindingSeed = { email: string; emailSourceUrl: string };

/** Keeps what a Claude found on the firm's own pages: the address and its page, or no address and the page looked at. */
export async function recordEmailFinding(supabase: SupabaseClient, companyNumber: string, finding: EmailFindingSeed, accountId: string): Promise<void> {
	const row = { email: finding.email, email_source_url: finding.emailSourceUrl, email_searched_at: new Date().toISOString(), email_searched_by: accountId };
	const { error } = await supabase.from(pickedTable).update(row).eq('company_number', companyNumber);
	if (error) throw error;
}
