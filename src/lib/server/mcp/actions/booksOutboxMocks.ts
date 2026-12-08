import { vi } from 'vitest';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

vi.mock('$lib/server/email/sendTransactionalEmail', async () => {
	const { outbox } = await import('./booksOutbox.fixture');
	return { sendTransactionalEmail: async (email: TransactionalEmail) => (outbox.emails.push(email), outbox.delivery) };
});
