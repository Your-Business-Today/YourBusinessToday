import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';

export type ScoreboardStepName = 'picked' | 'sent' | 'replied' | 'answered' | 'booked' | 'held';

/** One step of the sales journey on the scoreboard: what it counts, who moves a firm through it, and the step it follows. */
export type ScoreboardStep = { name: ScoreboardStepName; label: string; owner: string; follows: ScoreboardStepName | null };

/** The director who looks after a client once won, and so owns what is invoiced. */
export const clientManager = { name: 'Jeremy Ferendinos' } as const;

/** The steps a sale moves down, in order, each with its owner beside it so a stalled step names who to ask. */
export const scoreboardSteps: ScoreboardStep[] = [
	{ name: 'picked', label: 'Firms picked', owner: 'YBT, the morning run', follows: null },
	{ name: 'sent', label: 'Approaches sent', owner: 'The directors, approving each batch', follows: 'picked' },
	{ name: 'replied', label: 'Replies', owner: 'Claude, logging replies from the consulting inbox', follows: 'sent' },
	{ name: 'answered', label: 'Questions answered', owner: 'The prospect, on the questions page', follows: 'replied' },
	{ name: 'booked', label: `Meetings booked for ${salesMeetingHost.name}`, owner: 'The prospect, choosing a time', follows: 'answered' },
	{ name: 'held', label: 'Meetings held', owner: salesMeetingHost.name, follows: null }
];

export const invoicedLabel = 'Invoiced outside Jewel, before VAT';
