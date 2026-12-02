import { emailLinkFields } from '$lib/data/emailLinkFields';
import { localDestinationOrDefault } from './localDestination';

export type EmailToken = { hashed_token: string; verification_type: string };

const confirmPath = '/auth/confirm';

/**
 * A link to this site's own confirm page, which checks the token on the server and opens the
 * session there once its person presses Continue. Supabase's own verify link hands the session
 * back in the URL fragment, which a server-rendered callback never sees.
 */
export function confirmLinkFor(origin: string, token: EmailToken, destination: string | null): string {
	const query = new URLSearchParams({
		[emailLinkFields.tokenHash]: token.hashed_token,
		[emailLinkFields.linkType]: token.verification_type,
		[emailLinkFields.next]: localDestinationOrDefault(destination)
	});
	return `${origin}${confirmPath}?${query}`;
}
