import type { SupabaseClient } from '@supabase/supabase-js';
import { judgeWebsite } from './judgeWebsite';
import { saveWebsiteCheck } from './websiteCheckStore';
import type { Client } from '$lib/server/clients/clientRecord';
import type { WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';

/** Checks the client's website now and keeps the check. */
export async function checkClientWebsite(supabase: SupabaseClient, client: Client, checkedBy: string | null): Promise<WebsiteCheck> {
	const check = await judgeWebsite(client.id, client.website, new Date());
	await saveWebsiteCheck(supabase, check, checkedBy);
	return check;
}
