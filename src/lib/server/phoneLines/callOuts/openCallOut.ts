import type { SupabaseClient } from '@supabase/supabase-js';
import { companyDetails } from '$lib/data/companyDetails';
import { callOutPagePath, type CallOutEngineer } from '$lib/data/phoneLines/callOuts/callOut';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import { confirmationNumberOf, hasAgreedToReviewText } from '$lib/data/phoneLines/clientConfirmation';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { callOutEngineerTable, callOutTable, engineersTextedAbout } from './callOutRecord';

async function keepCallOut(service: SupabaseClient, line: PhoneLine, report: CallReport, message: string): Promise<string> {
	const row = {
		phone_line_id: line.id,
		agent_call_id: report.callId,
		message,
		caller_number: confirmationNumberOf(report),
		has_agreed_to_review: hasAgreedToReviewText(report)
	};
	const kept = await service.from(callOutTable).upsert(row, { onConflict: 'agent_call_id', ignoreDuplicates: true });
	if (kept.error) throw kept.error;
	const { data, error } = await service.from(callOutTable).select('id').eq('agent_call_id', report.callId).single();
	if (error) throw error;
	return String(data.id);
}

/**
 * Keeps a call-out the voice agent took and gives everyone the line rings first a link of their own to accept it by.
 * A report sent twice keeps the one call-out and the same links.
 */
export async function openCallOut(service: SupabaseClient, line: PhoneLine, report: CallReport, message: string): Promise<CallOutEngineer[]> {
	const callOutId = await keepCallOut(service, line, report, message);
	const engineers = line.putThroughPeople.filter((person) => person.isRungFirst);
	const rows = engineers.map(({ name, number }) => ({ phone_line_id: line.id, call_out_id: callOutId, name, number }));
	const { error } = await service.from(callOutEngineerTable).upsert(rows, { onConflict: 'call_out_id,number', ignoreDuplicates: true });
	if (error) throw error;
	return engineersTextedAbout(service, callOutId);
}

/** The address of an engineer's own link. */
export function callOutLink(engineer: CallOutEngineer): string {
	return `${companyDetails.websiteUrl}${callOutPagePath}${engineer.token}`;
}
