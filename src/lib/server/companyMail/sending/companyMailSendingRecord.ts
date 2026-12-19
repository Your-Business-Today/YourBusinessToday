import type { SupabaseClient } from '@supabase/supabase-js';
import type { CompanySendingKind } from '$lib/data/companyMail/companySending';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';

export const companyMailSendingsTable = 'company_mail_sendings';

/** One email that left from a company's own address. */
export type CompanyMailSending = { organisationId: string; kind: CompanySendingKind; fromAddress: string; sentTo: string; subject: string };

/** How many emails left from the company's address since the moment given, or null while migration 0509 has not run. */
export async function countSentSince(supabase: SupabaseClient, organisationId: string, since: Date): Promise<number | null> {
	const { count, error } = await supabase
		.from(companyMailSendingsTable)
		.select('id', { count: 'exact', head: true })
		.eq('organisation_id', organisationId)
		.gte('sent_at', since.toISOString());
	if (await isWaitingOnMigration(error, 'countSentSince')) return null;
	if (error) throw error;
	return count ?? 0;
}

export async function keepCompanyMailSending(supabase: SupabaseClient, sending: CompanyMailSending): Promise<void> {
	const { organisationId, kind, fromAddress, sentTo, subject } = sending;
	const row = { organisation_id: organisationId, kind, from_address: fromAddress, sent_to: sentTo, subject };
	const { error } = await supabase.from(companyMailSendingsTable).insert(row);
	if (error) throw error;
}
