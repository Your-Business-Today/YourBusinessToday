import type { OutboxStanding } from './outboxStanding';

/** One approach email on the Outbox: the firm and its lead, who it went to, what it said, when, and where it stands. */
export type OutboxEntry = {
	id: string;
	firmName: string;
	companyNumber: string;
	clientId: string | null;
	toEmail: string;
	subject: string;
	body: string;
	sentAt: string | null;
	draftedAt: string;
	standing: OutboxStanding;
};
