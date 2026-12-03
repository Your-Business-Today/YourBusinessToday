import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { EmailDelivery } from '$lib/data/emailDelivery';

/** How each sending of an account closure confirmation reads on its badge. */
export const accountClosureDeliveryBadges: Record<EmailDelivery, { label: string; tone: BadgeTone }> = {
	sent: { label: 'Sent', tone: 'positive' },
	skipped: { label: 'Not sent: email not set up', tone: 'warning' },
	failed: { label: 'Not sent: email failed', tone: 'warning' }
};
