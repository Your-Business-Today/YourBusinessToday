import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from './approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import type { ApproachRedraft } from './validateApproachRedraft';

/**
 * Replaces the wording of an email not yet sent, with the linked firms it is now regarding, and clears any old ask
 * for a redraft; answers false when it has gone or been taken out.
 */
export async function replaceDraftWording(supabase: SupabaseClient, redraft: ApproachRedraft, coveredCompanyNumbers: string[], redraftedBy: string): Promise<boolean> {
	const wording = {
		subject: redraft.subject,
		body: redraft.body,
		paragraph_findings: redraft.paragraphFindings,
		covered_company_numbers: coveredCompanyNumbers,
		drafted_by: redraftedBy,
		redraft_asked_at: null,
		redraft_note: null
	};
	const query = supabase.from(approachTables.approaches).update(wording).eq('id', redraft.approachId);
	const { data, error } = await query.in('state', [approachStates.drafted, approachStates.failed]).select('id');
	if (error) throw error;
	return data.length > 0;
}

/** The firm a draft is written to and the address it goes to, or null when there is no such draft. */
export async function getDraftAddressee(supabase: SupabaseClient, approachId: string): Promise<{ companyNumber: string; toEmail: string } | null> {
	const { data, error } = await supabase.from(approachTables.approaches).select('company_number, to_email').eq('id', approachId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { companyNumber: data.company_number as string, toEmail: data.to_email as string };
}

/** The firm among those named that has been written to already, and when; null when no email to any of them has gone. */
export async function findFirmWrittenTo(supabase: SupabaseClient, companyNumbers: string[]): Promise<{ companyNumber: string; sentAt: string } | null> {
	if (companyNumbers.length === 0) return null;
	const sent = supabase.from(approachTables.approaches).select('company_number, sent_at').in('company_number', companyNumbers).eq('state', approachStates.sent);
	const { data, error } = await sent.order('sent_at').limit(1).maybeSingle();
	if (error) throw error;
	return data === null ? null : { companyNumber: data.company_number as string, sentAt: data.sent_at as string };
}
