import type { SupabaseClient } from '@supabase/supabase-js';
import { companySendingLimits, startOfUkToday, type CompanySendingToday } from '$lib/data/companyMail/companySending';
import { readMailHandle } from '$lib/server/mailHandles/mailHandleRecord';
import { countSentSince } from './companyMailSendingRecord';

/**
 * Where the company's own address stands today, or null while it sends from none: it has chosen no handle, or its
 * sendings cannot be counted yet because migration 0509 has not run, so nothing leaves from it uncounted.
 */
export async function findCompanySendingToday(supabase: SupabaseClient, organisationId: string): Promise<CompanySendingToday | null> {
	const handle = await readMailHandle(supabase, organisationId);
	if (handle === null) return null;
	const sentToday = await countSentSince(supabase, organisationId, startOfUkToday());
	if (sentToday === null) return null;
	return { address: handle.address, sentToday, limit: companySendingLimits.emailsPerUkDay };
}
