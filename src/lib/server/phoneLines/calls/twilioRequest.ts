import { twilioAccountSid, twilioAuthToken } from './telephonySecrets';

const twilioDeadlineMilliseconds = 4000;

/**
 * Posts a form to one of the Twilio account's resources, such as Messages, and answers whether Twilio took it: never
 * until the account id and auth token are both set, nor when Twilio does not answer in time.
 */
export async function postToTwilio(resource: string, form: URLSearchParams): Promise<boolean> {
	const accountSid = twilioAccountSid();
	const authToken = twilioAuthToken();
	if (accountSid === null || authToken === null) return false;
	const authorisation = `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString('base64')}`;
	const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/${resource}.json`, {
		method: 'POST',
		headers: { Authorization: authorisation, 'Content-Type': 'application/x-www-form-urlencoded' },
		body: form,
		signal: AbortSignal.timeout(twilioDeadlineMilliseconds)
	}).catch(() => null);
	return response !== null && response.ok;
}
