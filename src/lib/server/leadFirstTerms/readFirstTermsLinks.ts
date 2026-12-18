import { isUuid } from '$lib/data/isUuid';
import { firstTermsLinkColumns, firstTermsLinksTable, parseFirstTermsLinkRow } from './firstTermsLinkRecord';
import type { FirstTermsLink } from '$lib/data/leadFirstTerms/firstTermsLink';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every first terms link made for a company, the latest first. */
export async function readFirstTermsLinks(supabase: SupabaseClient, clientId: string): Promise<FirstTermsLink[]> {
	const { data, error } = await supabase
		.from(firstTermsLinksTable)
		.select(firstTermsLinkColumns)
		.eq('client_id', clientId)
		.order('made_at', { ascending: false });
	if (error) throw error;
	return data.map(parseFirstTermsLinkRow);
}

/** The link a token names, read as the service since whoever opens it is not signed in; null for a token that names none. */
export async function readFirstTermsLink(serviceSupabase: SupabaseClient, token: string): Promise<FirstTermsLink | null> {
	if (!isUuid(token)) return null;
	const { data, error } = await serviceSupabase.from(firstTermsLinksTable).select(firstTermsLinkColumns).eq('token', token).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseFirstTermsLinkRow(data);
}
