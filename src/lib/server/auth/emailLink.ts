import { emailLinkFields } from '$lib/data/emailLinkFields';
import type { EmailOtpType } from '@supabase/supabase-js';

const emailLinkTypes: readonly string[] = ['signup', 'invite', 'magiclink', 'recovery', 'email'];

export type EmailLink = { tokenHash: string; linkType: EmailOtpType; next: string | null };

/** The link as emailed, or null when it is not one this site sent. */
export function readEmailLink(read: (field: string) => string | null): EmailLink | null {
	const tokenHash = read(emailLinkFields.tokenHash);
	const linkType = read(emailLinkFields.linkType);
	if (tokenHash === null || tokenHash === '') return null;
	if (linkType === null || !emailLinkTypes.includes(linkType)) return null;
	return { tokenHash, linkType: linkType as EmailOtpType, next: read(emailLinkFields.next) };
}
