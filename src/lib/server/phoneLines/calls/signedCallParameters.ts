import { error } from '@sveltejs/kit';
import { twilioAuthToken } from './telephonySecrets';
import { isSignedByTwilio } from './twilioSignature';

const HttpStatus = { forbidden: 403, serviceUnavailable: 503 } as const;
const signatureHeader = 'x-twilio-signature';

/** The fields Twilio posted with a call step, once its signature over this address is proved; refused otherwise. */
export async function signedCallParameters(request: Request, address: URL): Promise<Record<string, string>> {
	const authToken = twilioAuthToken();
	if (authToken === null) error(HttpStatus.serviceUnavailable, 'phone_lines_not_configured');
	const formData = await request.formData();
	const parameters = Object.fromEntries([...formData.entries()].map(([field, value]) => [field, String(value)]));
	const signature = request.headers.get(signatureHeader) ?? '';
	if (!isSignedByTwilio(authToken, address.href, parameters, signature)) error(HttpStatus.forbidden, 'invalid_signature');
	return parameters;
}
