import { serviceEndLimits } from './serviceEndConfirmationRecord';
import type { DraftedColumns } from './draftServiceEndConfirmation';

const columnLimits: Record<string, number> = {
	held_reason: serviceEndLimits.longestHeldReason,
	recipient_name: serviceEndLimits.longestName,
	recipient_email: serviceEndLimits.longestEmail,
	subject: serviceEndLimits.longestSubject,
	body: serviceEndLimits.longestBody
};

/** The sentence naming the first column whose text its column cannot hold, or null when every one fits. */
export function oversizedColumnRefusal(columns: DraftedColumns): string | null {
	for (const [column, longest] of Object.entries(columnLimits)) {
		const value = columns[column];
		const isTooLong = typeof value === 'string' && value.length > longest;
		if (isTooLong) return `The confirmation's ${column.replace('_', ' ')} is longer than the ${longest} characters it may hold.`;
	}
	return null;
}
