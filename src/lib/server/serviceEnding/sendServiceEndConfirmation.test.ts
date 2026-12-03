import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clearConfirmations, confirmationsService, heldConfirmations } from './confirmationsTable.fixture';

const sent = vi.hoisted(() => ({ emails: [] as Record<string, unknown>[], delivery: 'sent' }));

vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: Record<string, unknown>) => (sent.emails.push(email), sent.delivery)
}));

const { sendServiceEndConfirmation } = await import('./sendServiceEndConfirmation');

const sentEmails = sent.emails;

const draft = {
	id: 'confirmation-1',
	organisation_id: 'org-client',
	ends_on: '2026-12-31',
	state: 'drafted',
	held_reason: '',
	recipient_contact_id: 'contact-jo',
	recipient_name: 'Jo Prentice',
	recipient_email: 'jo@prentice.example',
	subject: 'Your Business Today: confirmation that your service ends on 31 December 2026',
	body: 'Hi Jo,\n\nThis confirms it.',
	recorded_at: '2026-11-30T09:00:00Z',
	sent_at: null
};

describe('sending an end-of-service confirmation with one press', () => {
	beforeEach(() => {
		clearConfirmations();
		sentEmails.length = 0;
		sent.delivery = 'sent';
		heldConfirmations.push({ ...draft });
	});

	it('emails the contact with a copy to consulting@ and keeps it as sent', async () => {
		const answer = await sendServiceEndConfirmation(confirmationsService(), draft.id, 'account-jeremy');
		expect(answer.isSent).toBe(true);
		expect(sentEmails).toMatchObject([{ to: draft.recipient_email, subject: draft.subject, bcc: 'consulting@yourbusiness.today' }]);
		expect(heldConfirmations[0]).toMatchObject({ state: 'sent', sent_by: 'account-jeremy' });
	});

	it('never sends the same confirmation twice', async () => {
		await sendServiceEndConfirmation(confirmationsService(), draft.id, 'account-jeremy');
		const second = await sendServiceEndConfirmation(confirmationsService(), draft.id, 'account-jeremy');
		expect(second).toEqual({ isSent: false, reason: 'It has already been sent.' });
		expect(sentEmails).toHaveLength(1);
	});

	it('puts it back to drafted when the email fails', async () => {
		sent.delivery = 'failed';
		const answer = await sendServiceEndConfirmation(confirmationsService(), draft.id, 'account-jeremy');
		expect(answer.isSent).toBe(false);
		expect(heldConfirmations[0]).toMatchObject({ state: 'drafted', sent_at: null });
	});

	it('refuses one held for staff, saying why', async () => {
		heldConfirmations[0] = { ...draft, state: 'held', held_reason: 'No countersigned contract is on file.' };
		const answer = await sendServiceEndConfirmation(confirmationsService(), draft.id, 'account-jeremy');
		expect(answer).toEqual({ isSent: false, reason: 'It is held: No countersigned contract is on file.' });
		expect(sentEmails).toEqual([]);
	});
});
