import { postToTwilio } from './twilioRequest';

/**
 * Gives a call in progress a new script, which it leaves the receptionist to follow at once. Answers whether the phone
 * network took it: it does not when the caller has rung off.
 */
export async function giveLiveCallScript(callSid: string, script: string): Promise<boolean> {
	return postToTwilio(`Calls/${callSid}`, new URLSearchParams({ Twiml: script }));
}
