import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

/** Every email a books test's actions sent, and how the next one is to be answered. */
export const outbox = { emails: [] as TransactionalEmail[], delivery: 'sent' as 'sent' | 'skipped' | 'failed' };
