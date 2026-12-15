import type { KeptRow } from '../financials/financialsExport';
import { numberOf } from '../labour/labourFigures';
import { auditWordsOf } from './auditWords';

/** One thing done on a project, before it is put on the UK clock: when, whose stamp and what. */
export type ActivityEntry = { key: string; at: string; stamp: string; what: string };

const titleLength = 80;
const referenceDigits = 4;

/** The audit events the feed showed, in the words it showed them. */
export function auditEntriesOf(events: KeptRow[]): ActivityEntry[] {
	return events.flatMap((event) => {
		const what = auditWordsOf(event);
		if (what === null) return [];
		return [{ key: `audit-${event.AuditEventId ?? ''}`, at: event.OccurredAt ?? '', stamp: event.ActorEmail ?? '', what }];
	});
}

/** Each request raised on the project. */
export function requestEntriesOf(requests: KeptRow[]): ActivityEntry[] {
	return requests.map((request) => ({ key: `request-${request.RequestId ?? ''}`, at: request.RaisedAt ?? '', stamp: request.RaisedByEmail ?? '', what: `raised ${request.Reference ?? ''}` }));
}

/** Each variation raised on the project, by its number once it has one. */
export function variationEntriesOf(variations: KeptRow[]): ActivityEntry[] {
	return variations.map((variation) => ({
		key: `variation-${variation.VariationOrderId ?? ''}`,
		at: variation.CreatedAt ?? '',
		stamp: variation.CreatedByEmail ?? '',
		what: variationWordsOf(variation)
	}));
}

/** Each site instruction raised on the project. */
export function siteInstructionEntriesOf(instructions: KeptRow[]): ActivityEntry[] {
	return instructions.map((instruction) => ({
		key: `site-instruction-${instruction.SiteInstructionId ?? ''}`,
		at: instruction.CreatedAt ?? '',
		stamp: instruction.RaisedByEmail ?? '',
		what: `raised SI-${String(numberOf(instruction.Number)).padStart(referenceDigits, '0')}`
	}));
}

function variationWordsOf(variation: KeptRow): string {
	const number = numberOf(variation.Number);
	if (number > 0) return `raised V${number}`;
	const title = variation.Title ?? '';
	const shortened = title.length > titleLength ? `${title.slice(0, titleLength)}…` : title;
	return `raised a variation: ${shortened}`;
}
