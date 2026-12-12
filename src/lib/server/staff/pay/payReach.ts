import type { SupabaseClient } from '@supabase/supabase-js';
import { openStaffRegister, type StaffKeeper, type StaffRegisterView } from '../staffRegisterView';

/** The register as a director sees it, when the reader sits as one; null for anyone else, who may not touch pay. */
export async function openPayRegister(supabase: SupabaseClient, keeper: StaffKeeper): Promise<StaffRegisterView | null> {
	const view = await openStaffRegister(supabase, keeper);
	return view.isDirector ? view : null;
}
