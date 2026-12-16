import { validateLeadRefusal, type LeadRefusal } from '$lib/data/leadNo/leadNoRules';
import { leadRefusalsTable } from './leadNoRecords';
import type { SupabaseClient } from '@supabase/supabase-js';

const unknownClientCode = '23503';

/** A No a lead told us, as staff record it: which lead, when and how they told us, who records it and today in the UK. */
export type LeadRefusalOrder = { clientId: string; refusal: LeadRefusal; recordedBy: string; today: string };

/** Keeps the lead's No, which makes its deletion due within 30 days; answers null once kept, else why not. */
export async function recordLeadRefusal(service: SupabaseClient, order: LeadRefusalOrder): Promise<string | null> {
	const { toldOn, howTold } = order.refusal;
	const refusal = { toldOn: toldOn.trim(), howTold: howTold.trim() };
	const invalid = validateLeadRefusal(refusal, order.today);
	if (invalid !== null) return invalid;
	const row = { client_id: order.clientId, told_on: refusal.toldOn, how_told: refusal.howTold, recorded_by: order.recordedBy };
	const { error } = await service.from(leadRefusalsTable).upsert(row, { onConflict: 'client_id' });
	if (error?.code === unknownClientCode) return `No company ${order.clientId} is on the register.`;
	if (error) throw error;
	return null;
}
