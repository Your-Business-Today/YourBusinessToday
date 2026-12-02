import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from './approachRecord';
import { optedOutReason } from '$lib/data/approaches/approachRules';

const uuidShape = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The approach a stop link names, with whether its firm has stopped already; null for a link that names none. */
export type StopLinkApproach = { id: string; companyNumber: string; hasOptedOut: boolean };

/** Reads the approach the token names, as the service, since whoever opens the link is not signed in. */
export async function readStopLink(serviceSupabase: SupabaseClient, token: string): Promise<StopLinkApproach | null> {
	const isTokenShaped = uuidShape.test(token);
	if (!isTokenShaped) return null;
	const query = serviceSupabase.from(approachTables.approaches).select('id, company_number, opted_out_at');
	const { data, error } = await query.eq('opt_out_token', token).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { id: data.id as string, companyNumber: data.company_number as string, hasOptedOut: data.opted_out_at !== null };
}

/** Stops every approach to the firm for good: it goes on suppressed_companies, which the picker and every sending skip. */
export async function optOutOfApproaches(serviceSupabase: SupabaseClient, approach: StopLinkApproach): Promise<void> {
	const suppression = { company_number: approach.companyNumber, reason: optedOutReason };
	const suppressed = await serviceSupabase.from(approachTables.suppressed).upsert(suppression, { onConflict: 'company_number', ignoreDuplicates: true });
	if (suppressed.error) throw suppressed.error;
	const stamped = await serviceSupabase.from(approachTables.approaches).update({ opted_out_at: new Date().toISOString() }).eq('id', approach.id);
	if (stamped.error) throw stamped.error;
}
