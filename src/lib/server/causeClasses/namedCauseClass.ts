import { getCauseClasses } from './getCauseClasses';
import { causeClassNamed, unknownCauseClassRefusal, type CauseClass } from '$lib/data/causeClass';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The project's cause class of that name, or the refusal that names the classes it has. */
export async function namedCauseClass(supabase: SupabaseClient, projectId: string, name: string): Promise<CauseClass | string> {
	const classes = await getCauseClasses(supabase, projectId);
	return causeClassNamed(classes, name) ?? unknownCauseClassRefusal(name, classes);
}
