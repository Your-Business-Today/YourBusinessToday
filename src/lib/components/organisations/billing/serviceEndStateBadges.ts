import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { ServiceEndConfirmationState } from '$lib/data/serviceEnding/serviceEndConfirmation';

/** How each state of an end-of-service confirmation reads on its badge. */
export const serviceEndStateBadges: Record<ServiceEndConfirmationState, { label: string; tone: BadgeTone }> = {
	held: { label: 'Held for staff', tone: 'warning' },
	drafted: { label: 'Drafted, waiting to send', tone: 'progress' },
	sent: { label: 'Sent', tone: 'positive' },
	withdrawn: { label: 'Withdrawn', tone: 'neutral' }
};
