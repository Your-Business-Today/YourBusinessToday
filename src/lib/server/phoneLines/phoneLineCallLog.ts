import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallWay } from '$lib/data/phoneLines/callWay';
import type { ArrivingCall, CallOutcome } from '$lib/data/phoneLines/phoneLineCall';

const callLog = 'phone_line_calls';

/** Logs a call as it reaches a line and the way it is sent; a call the network asks about twice is logged once. */
export async function logCallReached(service: SupabaseClient, phoneLineId: string, call: ArrivingCall, way: CallWay): Promise<void> {
	const row = { phone_line_id: phoneLineId, call_sid: call.callSid, caller: call.caller, way };
	const { error } = await service.from(callLog).upsert(row, { onConflict: 'call_sid', ignoreDuplicates: true });
	if (error) throw error;
}

/** Notes on a call who in the team took it, once they pressed to answer. */
export async function logCallAnsweredBy(service: SupabaseClient, callSid: string, answeredBy: string): Promise<void> {
	const { error } = await service.from(callLog).update({ answered_by: answeredBy }).eq('call_sid', callSid);
	if (error) throw error;
}

/** Notes how ringing the team ended, with how long a person spoke to the caller when one answered. */
export async function logCallOutcome(
	service: SupabaseClient,
	callSid: string,
	outcome: CallOutcome,
	answeredSeconds: number | null
): Promise<void> {
	const { error } = await service.from(callLog).update({ outcome, answered_seconds: answeredSeconds }).eq('call_sid', callSid);
	if (error) throw error;
}

/** Whether a call reached the line named, so that a line's receptionist can move no call but its own. */
export async function isCallOnLine(service: SupabaseClient, callSid: string, phoneLineId: string): Promise<boolean> {
	const { data, error } = await service.from(callLog).select('call_sid').eq('call_sid', callSid).eq('phone_line_id', phoneLineId).maybeSingle();
	if (error) throw error;
	return data !== null;
}

/** Who in the team took a call, or null when nobody pressed to take it. */
export async function readCallAnsweredBy(service: SupabaseClient, callSid: string): Promise<string | null> {
	const { data, error } = await service.from(callLog).select('answered_by').eq('call_sid', callSid).maybeSingle();
	if (error) throw error;
	const answeredBy = data?.answered_by;
	return typeof answeredBy === 'string' ? answeredBy : null;
}
