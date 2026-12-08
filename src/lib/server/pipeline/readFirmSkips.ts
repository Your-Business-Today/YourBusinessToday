import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { contextKinds } from '$lib/data/prospectContext/contextRules';
import { contextTable } from '$lib/server/prospectContext/contextWriter';
import { readEveryRow } from './readEveryRow';
import { reasonInSkipNote, reasonInSuppression, type FirmSkip } from '$lib/data/pipeline/firmSkip';
import { skipNoteOpening } from '$lib/data/pipeline/skipNote';

/** Every firm taken off the Pipeline, with when and why: the reason is the latest skip note kept on the firm, else what its suppression says. */
export async function readFirmSkips(supabase: SupabaseClient): Promise<Map<string, FirmSkip>> {
	const [suppressions, reasons] = await Promise.all([readSuppressions(supabase), readSkipReasons(supabase)]);
	return new Map(
		suppressions.map((row) => {
			const companyNumber = row.company_number as string;
			const why = reasons.get(companyNumber) ?? reasonInSuppression(row.reason as string);
			return [companyNumber, { skippedAt: row.suppressed_at as string, why }];
		})
	);
}

function readSuppressions(supabase: SupabaseClient): Promise<Record<string, unknown>[]> {
	const columns = 'company_number, reason, suppressed_at';
	return readEveryRow((first, last) => supabase.from(approachTables.suppressed).select(columns).order('company_number').range(first, last));
}

async function readSkipReasons(supabase: SupabaseClient): Promise<Map<string, string>> {
	const rows = await readEveryRow((first, last) =>
		supabase.from(contextTable).select('company_number, body').eq('kind', contextKinds.note).like('body', `${skipNoteOpening}%`).order('added_at').order('id').range(first, last)
	);
	return new Map(rows.map((row) => [row.company_number as string, reasonInSkipNote(row.body as string)]));
}
