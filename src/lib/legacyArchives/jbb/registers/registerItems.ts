import type { KeptRow } from '../financials/financialsExport';
import { isKeptTrue, numberOf, wholePoundsOf } from '../labour/labourFigures';
import { daysBetween, utcDayOf } from '../projects/utcDays';
import { keptDateOf } from '../variations/variationReadings';

const noValueMark = '—';
const flaggedWithinDays = 30;

/** How a register date stood at the export: unset, lapsed, due inside 30 days, or further off. */
export type DueStanding = { text: string; isFlagged: boolean };

/** One row of a company register as the portal listed it. */
export type ArchivedRegisterItem = {
	itemId: string;
	keptKind: string;
	name: string;
	counterparty: string;
	reference: string;
	costText: string;
	billingCycle: string;
	keyDate: DueStanding;
	secondaryDate: DueStanding;
};

/** The active rows of every register, as the portal listed them; a deactivated row is history the portal no longer showed. */
export function activeRegisterItemsOf(rows: KeptRow[], exportBuiltAt: string): ArchivedRegisterItem[] {
	return rows.filter(({ IsActive }) => isKeptTrue(IsActive?.toLowerCase())).map((row) => registerItemOf(row, exportBuiltAt));
}

function registerItemOf(row: KeptRow, exportBuiltAt: string): ArchivedRegisterItem {
	const { RegisterItemId = '', Kind = '', Name = '', Counterparty = '', Reference = '', Cost, BillingCycle = '', KeyDate = '', SecondaryDate = '' } = row;
	const cost = numberOf(Cost);
	return {
		itemId: RegisterItemId,
		keptKind: Kind.trim(),
		name: Name,
		counterparty: Counterparty,
		reference: Reference,
		costText: cost === 0 ? noValueMark : wholePoundsOf(cost),
		billingCycle: BillingCycle,
		keyDate: dueStandingOf(KeyDate, exportBuiltAt),
		secondaryDate: dueStandingOf(SecondaryDate, exportBuiltAt)
	};
}

/** A register date as at the export: flagged when lapsed or due inside 30 days, as the portal flagged it. */
export function dueStandingOf(keptDate: string, exportBuiltAt: string): DueStanding {
	if (keptDate === '') return { text: noValueMark, isFlagged: false };
	const dateText = keptDateOf(keptDate);
	const daysLeft = daysBetween(utcDayOf(exportBuiltAt), utcDayOf(keptDate));
	if (daysLeft < 0) return { text: `${dateText} · lapsed`, isFlagged: true };
	if (daysLeft <= flaggedWithinDays) return { text: `${dateText} · ${daysLeft} d`, isFlagged: true };
	return { text: dateText, isFlagged: false };
}

/** How many active rows each register holds, by its kept kind. */
export function countsByKind(items: ArchivedRegisterItem[]): Map<string, number> {
	const counts = new Map<string, number>();
	for (const { keptKind } of items) counts.set(keptKind, (counts.get(keptKind) ?? 0) + 1);
	return counts;
}
