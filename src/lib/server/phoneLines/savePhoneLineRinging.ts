import type { SupabaseClient } from '@supabase/supabase-js';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { givenText } from '$lib/data/phoneLines/phoneLineRules';
import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
import { validatePhoneLineRinging, type PhoneLineRingingGiven } from '$lib/data/phoneLines/ringingRules';
import { findPhoneLineId } from './findPhoneLineId';
import { findReceptionistOnLine } from './receptionist/receptionistRecord';

/** Sets how a line rings the team before the voice agent answers, or answers the sentence saying what does not fit. */
export async function savePhoneLineRinging(
	supabase: SupabaseClient,
	given: Record<string, string>
): Promise<PhoneLineRingingGiven | string> {
	const lineId = await findPhoneLineId(supabase, givenText(given, phoneLineFields.lineCode));
	const receptionist = lineId === null ? null : await findReceptionistOnLine(supabase, lineId);
	const ringing = validatePhoneLineRinging(given, receptionist);
	if (typeof ringing === 'string') return ringing;
	const row = {
		ring_seconds: ringing.ringSeconds,
		opens_at: ringing.opensAt,
		closes_at: ringing.closesAt,
		missed_call_greeting: ringing.missedCallGreeting,
		voice_agent_number_id: ringing.voiceAgentNumberId,
		voice_agent_assistant_id: ringing.voiceAgentAssistantId,
		is_call_out_line: ringing.isCallOutLine,
		client_confirmation: ringing.clientConfirmation,
		review_link: ringing.reviewLink
	};
	const { data, error } = await supabase.from('phone_lines').update(row).eq('line_code', ringing.lineCode).select('id');
	if (error) throw error;
	return (data ?? []).length > 0 ? ringing : phoneLineRefusals.lineNotHeld;
}
