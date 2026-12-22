import { describe, expect, it } from 'vitest';
import { declinedReason } from '../approaches/approachRules';
import { followUpStates } from '../followUps/followUp';
import { historyOf } from './firmHistory';
import type { PreOnboardingInvitation } from '../preOnboarding/preOnboardingInvitation';
import type { ProspectApproach } from '../approaches/approach';

const approach = { sentAt: '2026-12-01T09:00:00Z', subject: 'A thought on your tenders', toEmail: 'jo@acme.example' } as ProspectApproach;
const invitation = {
	replySummary: 'Keen to talk',
	repliedAt: '2026-12-02T10:00:00Z',
	invitedAt: '2026-12-02T11:00:00Z',
	remindedAt: null,
	answeredAt: '2026-12-03T08:00:00Z',
	meetingAt: '2026-12-08T10:00:00Z'
} as PreOnboardingInvitation;

describe('a firm’s history after its email', () => {
	it('lists the email, the reply, the questions and the booking in the order they happened', () => {
		const steps = historyOf({ approach, followUps: [], invitation, inviteSentAt: null, suppression: null });
		expect(steps.map((step) => step.at)).toEqual(['2026-12-01T09:00:00Z', '2026-12-02T10:00:00Z', '2026-12-02T11:00:00Z', '2026-12-03T08:00:00Z', '2026-12-03T08:00:00Z']);
		expect(steps[1].said).toContain('Keen to talk');
		expect(steps[4].said).toContain('Booked a meeting');
	});

	it('says each follow-up that went, and leaves out one still waiting', () => {
		const wentOut = { id: '1', body: 'One more thing.', state: followUpStates.sent, draftedAt: '2026-12-05T09:00:00Z', sentAt: '2026-12-05T10:00:00Z' };
		const waiting = { ...wentOut, id: '2', state: followUpStates.drafted, sentAt: null };
		const steps = historyOf({ approach, followUps: [wentOut, waiting], invitation: null, inviteSentAt: null, suppression: null });
		expect(steps.map((step) => step.said).slice(1)).toEqual(['Sent follow-up 1.']);
	});

	it('says a firm that said no is never approached again', () => {
		const steps = historyOf({ approach, followUps: [], invitation: null, inviteSentAt: null, suppression: { reason: declinedReason, at: '2026-12-02T10:00:00Z' } });
		expect(steps.at(-1)?.said).toBe('Said no. It is never approached again.');
	});

	it('is empty for a firm whose email has not gone', () => {
		expect(historyOf({ approach: null, followUps: [], invitation: null, inviteSentAt: null, suppression: null })).toEqual([]);
	});
});
