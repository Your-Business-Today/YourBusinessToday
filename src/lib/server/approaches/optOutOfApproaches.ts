import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from './approachRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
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

/** Stops every approach to the firm, and to the linked firms its email was regarding, for good: each goes on suppressed_companies, which the picker and every sending skip. */
export async function optOutOfApproaches(serviceSupabase: SupabaseClient, approach: StopLinkApproach): Promise<void> {
	const stopped = [approach.companyNumber, ...(await readFirmsRegarded(serviceSupabase, approach.id))];
	const suppressions = stopped.map((companyNumber) => ({ company_number: companyNumber, reason: optedOutReason }));
	const suppressed = await serviceSupabase.from(approachTables.suppressed).upsert(suppressions, { onConflict: 'company_number', ignoreDuplicates: true });
	if (suppressed.error) throw suppressed.error;
	const stamped = await serviceSupabase.from(approachTables.approaches).update({ opted_out_at: new Date().toISOString() }).eq('id', approach.id);
	if (stamped.error) throw stamped.error;
}

/** The linked firms the email was regarding as well; none while the column that names them (0316) is still to be added, so a stop link never fails for want of it. */
async function readFirmsRegarded(serviceSupabase: SupabaseClient, approachId: string): Promise<string[]> {
	const { data, error } = await serviceSupabase.from(approachTables.approaches).select('covered_company_numbers').eq('id', approachId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data?.covered_company_numbers ?? []) as string[];
}
