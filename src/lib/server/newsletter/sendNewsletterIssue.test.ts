import { beforeEach, describe, expect, it, vi } from 'vitest';
import { newsletterIssueStates, newslettersSentPerRun } from '$lib/data/newsletter/newsletterIssueRules';
import type { NewsletterIssue } from '$lib/data/newsletter/newsletterIssue';
import type { Subscriber } from './mailingList';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({
	subscribers: [] as Subscriber[],
	writtenTo: new Set<string>(),
	delivery: 'sent' as 'sent' | 'failed' | 'skipped',
	recorded: [] as [string, string][],
	emails: [] as { to: string; headers?: Record<string, string> }[],
	isMarkedSent: false
}));

vi.mock('$lib/data/newsletter/newsletterIssueRules', async (importOriginal) => ({
	...(await importOriginal<object>()),
	pauseBetweenSendsMilliseconds: 0
}));
vi.mock('./mailingList', () => ({
	readSubscribers: async () => fake.subscribers,
	readSignUpsWrittenTo: async () => fake.writtenTo,
	recordSending: async (_supabase: unknown, _issueId: string, signUpId: string, delivery: string) => fake.recorded.push([signUpId, delivery]),
	countSentTo: async () => fake.recorded.filter(([, delivery]) => delivery === 'sent').length
}));
vi.mock('./newsletterIssueWriter', () => ({
	markSendingStarted: async () => undefined,
	markIssueSent: async () => {
		fake.isMarkedSent = true;
	}
}));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: { to: string; headers?: Record<string, string> }) => {
		fake.emails.push(email);
		return fake.delivery;
	}
}));

const { sendNewsletterRun } = await import('./sendNewsletterIssue');

const supabase = {} as SupabaseClient;
const issue: NewsletterIssue = {
	id: 'issue-1', subject: 'This week', previewText: '', body: 'Hello.', state: newsletterIssueStates.approved,
	writtenAt: '2026-12-03T10:00:00Z', approvedAt: '2026-12-03T11:00:00Z', approvedBy: 'james', sendingStartedAt: null, sentAt: null
};

function subscribersNumbered(count: number): Subscriber[] {
	return Array.from({ length: count }, (_, index) => ({ signUpId: `sign-up-${index}`, email: `reader${index}@example.com`, unsubscribeToken: `token-${index}` }));
}

beforeEach(() => {
	Object.assign(fake, { subscribers: subscribersNumbered(3), writtenTo: new Set(), delivery: 'sent', recorded: [], emails: [], isMarkedSent: false });
});

describe('sending an approved issue to the mailing list', () => {
	it('writes to everyone still on the list, each with their own link to leave, and marks the issue sent', async () => {
		const run = await sendNewsletterRun(supabase, issue);
		expect(run).toMatchObject({ sent: 3, failed: 0, stillToGo: 0, sentInAll: 3 });
		expect(fake.emails[1].headers?.['List-Unsubscribe']).toBe('<https://yourbusiness.today/newsletter/unsubscribe/token-1>');
		expect(fake.emails[1].headers?.['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
		expect(fake.isMarkedSent).toBe(true);
	});

	it('never writes twice to someone an earlier run reached', async () => {
		fake.writtenTo = new Set(['sign-up-0', 'sign-up-2']);
		await sendNewsletterRun(supabase, issue);
		expect(fake.emails.map((email) => email.to)).toEqual(['reader1@example.com']);
	});

	it('stops at a run’s worth and leaves the rest, and the issue unsent, for the next run', async () => {
		fake.subscribers = subscribersNumbered(newslettersSentPerRun + 5);
		const run = await sendNewsletterRun(supabase, issue);
		expect(run).toMatchObject({ sent: newslettersSentPerRun, stillToGo: 5 });
		expect(fake.isMarkedSent).toBe(false);
	});

	it('records a failed email so it is not tried again, and stops when the site cannot send at all', async () => {
		fake.delivery = 'failed';
		expect(await sendNewsletterRun(supabase, issue)).toMatchObject({ sent: 0, failed: 3 });
		Object.assign(fake, { delivery: 'skipped', recorded: [], emails: [], isMarkedSent: false });
		const run = await sendNewsletterRun(supabase, issue);
		expect(run).toMatchObject({ isEmailUnconfigured: true, stillToGo: 3 });
		expect(fake.emails).toHaveLength(1);
		expect(fake.isMarkedSent).toBe(false);
	});
});
