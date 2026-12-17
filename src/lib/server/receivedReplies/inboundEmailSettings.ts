import { env } from '$env/dynamic/private';
import { companyDetails } from '$lib/data/companyDetails';

/** What the site needs to receive replies: the webhook's signing secret and a Resend key that can read received mail. */
export type InboundEmailSettings = {
	webhookSecret: string;
	receivingKey: string;
};

/**
 * The inbound route's settings, from RESEND_WEBHOOK_SECRET (whsec_…) and RESEND_RECEIVING_API_KEY (a full access
 * key: a sending key cannot read a received email). Null until both are set, so nothing is received half set up.
 */
export function inboundEmailSettings(): InboundEmailSettings | null {
	const webhookSecret = env.RESEND_WEBHOOK_SECRET ?? '';
	const receivingKey = env.RESEND_RECEIVING_API_KEY ?? '';
	if (webhookSecret === '' || receivingKey === '') return null;
	return { webhookSecret, receivingKey };
}

/**
 * Where a reply to an approach email goes: the address the site receives once the inbound route is set up, so the
 * firm moves to Replied by itself, and consulting until then, so no reply ever bounces.
 */
export function approachReplyAddress(): string {
	if (inboundEmailSettings() === null) return companyDetails.consultingEmail;
	return companyDetails.repliesReceivedEmail;
}
