import type { ExitStep, ExitStepKind } from '$lib/data/serviceEnding/exitSteps';
import { paragraphBreak } from '../serviceEndConfirmationRecord';

export const exitStepTable = 'service_end_steps';

/** The limits of migration 0307's columns, stated once for the check before each write. */
export const exitStepLimits = { longestDetail: 4000, longestEmail: 254, longestSubject: 200, longestBody: 5000 } as const;

export const exitStepColumns = 'id, confirmation_id, kind, done_on, done_by, detail, recipient_email, subject, body, sent_at';

export type ExitStepRow = {
	id: string;
	confirmation_id: string;
	kind: ExitStepKind;
	done_on: string;
	done_by: string | null;
	detail: string;
	recipient_email: string | null;
	subject: string | null;
	body: string | null;
	sent_at: string | null;
};

export function parseExitStepRow(row: ExitStepRow): ExitStep {
	return {
		id: row.id,
		confirmationId: row.confirmation_id,
		kind: row.kind,
		doneOn: row.done_on,
		doneBy: row.done_by,
		detail: row.detail,
		recipientEmail: row.recipient_email,
		email: row.subject === null || row.body === null ? null : { subject: row.subject, paragraphs: row.body.split(paragraphBreak) },
		sentAt: row.sent_at
	};
}

const columnLimits: Record<string, number> = {
	detail: exitStepLimits.longestDetail,
	recipient_email: exitStepLimits.longestEmail,
	subject: exitStepLimits.longestSubject,
	body: exitStepLimits.longestBody
};

/** The sentence naming the first column whose text its column cannot hold, or null when every one fits. */
export function oversizedStepRefusal(row: Record<string, unknown>): string | null {
	for (const [column, longest] of Object.entries(columnLimits)) {
		const value = row[column];
		const isTooLong = typeof value === 'string' && value.length > longest;
		if (isTooLong) return `The step's ${column.replace('_', ' ')} is longer than the ${longest} characters it may hold.`;
	}
	return null;
}
