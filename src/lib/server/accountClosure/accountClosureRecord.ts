import type { AccountClosureConfirmation } from '$lib/data/accountClosure/accountClosureConfirmation';
import type { EmailDelivery } from '$lib/data/emailDelivery';

export const accountClosureTable = 'account_closure_confirmations';

/** The limits of migration 0307's columns, stated once for the check before each write. */
export const accountClosureLimits = { longestName: 200, longestEmail: 254, shortestEmail: 3, longestSubject: 300, longestBody: 5000 } as const;

export const accountClosureColumns =
	'id, organisation_id, closed_name, closed_email, closed_on, recipient_name, recipient_email, subject, body, delivery, recorded_at';

export type AccountClosureRow = {
	id: string;
	organisation_id: string;
	closed_name: string;
	closed_email: string;
	closed_on: string;
	recipient_name: string;
	recipient_email: string;
	subject: string;
	body: string;
	delivery: EmailDelivery;
	recorded_at: string;
};

export const paragraphBreak = '\n\n';

export function parseAccountClosureRow(row: AccountClosureRow): AccountClosureConfirmation {
	return {
		id: row.id,
		organisationId: row.organisation_id,
		closed: { name: row.closed_name, email: row.closed_email },
		closedOn: row.closed_on,
		recipient: { name: row.recipient_name, email: row.recipient_email },
		email: { subject: row.subject, paragraphs: row.body.split(paragraphBreak) },
		delivery: row.delivery,
		recordedAt: row.recorded_at
	};
}
