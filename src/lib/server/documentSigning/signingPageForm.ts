import { emailDeliveries } from '$lib/data/emailDelivery';
import type { LinkSending } from './signingCommands';

/** The send-for-signature form read into the shape the connector takes, so one check guards both doors. */
export function signingFormInput(form: FormData): Record<string, unknown> {
	const names = form.getAll('signerName').map(String);
	const emails = form.getAll('signerEmail').map(String);
	const signers = names.map((name, index) => ({ name, email: emails[index] ?? '' })).filter(({ name, email }) => `${name}${email}`.trim() !== '');
	return {
		signers,
		signingOrder: String(form.get('signingOrder') ?? ''),
		expiresOn: String(form.get('expiresOn') ?? ''),
		message: String(form.get('message') ?? '')
	};
}

/** Which links did not go, and that sending again tries again; null when every one went. */
export function unsentLinksNotice(sendings: LinkSending[]): string | null {
	const unsent = sendings.filter(({ delivery }) => delivery !== emailDeliveries.sent);
	if (unsent.length === 0) return null;
	const names = unsent.map(({ signer }) => signer.name).join(', ');
	return `Kept, but the email to ${names} did not go. Press Send link again beside them to try again.`;
}
