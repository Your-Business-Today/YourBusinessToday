import type { SupabaseClient } from '@supabase/supabase-js';
import { callOutMessageText } from '$lib/data/phoneLines/callOutMessageText';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import { findPhoneLineByNumber } from './findPhoneLineByNumber';
import { textTheTeam } from './textTheTeam';

/**
 * Texts everyone a call-out line rings first the message the voice agent took, once the call has ended, so the whole
 * call-out team knows of it whoever rings the caller back. Any other line sends no text. Answers how many were sent.
 */
export async function textCallOutMessage(service: SupabaseClient, report: CallReport): Promise<number> {
	const line = await findPhoneLineByNumber(service, report.lineNumber);
	if (line === null) return 0;
	const { ringing } = line;
	if (!ringing.isCallOutLine) return 0;
	return textTheTeam(line, callOutMessageText(line.name, report));
}
