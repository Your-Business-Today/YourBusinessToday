import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { validateWebsiteCheck } from '$lib/data/websiteCheck/websiteCheckRules';
import { websiteReasons, type WebsiteReason } from '$lib/data/websiteCheck/websiteReasons';
import type { WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';

const checkColumns = 'client_id, website, score, is_weak, reasons, checked_at';

export async function saveWebsiteCheck(supabase: SupabaseClient, check: WebsiteCheck, checkedBy: string | null): Promise<void> {
	const refusal = validateWebsiteCheck(check);
	if (refusal !== null) throw new Error(refusal);
	const { error } = await supabase.from('client_website_checks').insert({
		client_id: check.clientId,
		website: check.website,
		score: check.score,
		is_weak: check.isWeak,
		reasons: check.reasons,
		checked_by: checkedBy,
		checked_at: check.checkedAt
	});
	if (error) throw error;
}

/** Each client's latest check, by client id; none until the migration has run. */
export async function findLatestWebsiteChecks(supabase: SupabaseClient, clientIds: string[]): Promise<Map<string, WebsiteCheck>> {
	const latest = new Map<string, WebsiteCheck>();
	if (clientIds.length === 0) return latest;
	const { data, error } = await supabase
		.from('client_website_checks')
		.select(checkColumns)
		.in('client_id', clientIds)
		.order('checked_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return latest;
	if (error) throw error;
	for (const row of data as Record<string, unknown>[]) {
		const check = parseWebsiteCheck(row);
		if (!latest.has(check.clientId)) latest.set(check.clientId, check);
	}
	return latest;
}

function parseWebsiteCheck(row: Record<string, unknown>): WebsiteCheck {
	const reasons = ((row.reasons ?? []) as string[]).filter((reason): reason is WebsiteReason => reason in websiteReasons);
	return {
		clientId: row.client_id as string,
		website: (row.website ?? '') as string,
		score: Number(row.score),
		isWeak: row.is_weak === true,
		reasons,
		checkedAt: row.checked_at as string
	};
}
