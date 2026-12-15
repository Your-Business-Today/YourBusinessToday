import type { KeptRow } from '../financials/financialsExport';
import { numberOf } from '../labour/labourFigures';
import { cardDayOf } from '../progress/progressDates';

/** One item of kit or materials held on a project, as the portal's inventory showed it. */
export type InventoryRow = {
	inventoryItemId: string;
	reference: string;
	product: string;
	details: string;
	location: string;
	locationDetails: string;
	added: string;
};

const unnumbered = 0;
const referenceDigits = 4;

/** A project's inventory, newest number first, as the portal listed it. */
export function inventoryOf(items: KeptRow[]): InventoryRow[] {
	const sorted = [...items].sort((first, second) => numberOf(second.Number) - numberOf(first.Number));
	return sorted.map(inventoryRowOf);
}

function inventoryRowOf(item: KeptRow): InventoryRow {
	const { InventoryItemId = '', ProductName = '', ProductDetails = '', Location = '', LocationDetails = '', CreatedAt = '' } = item;
	return {
		inventoryItemId: InventoryItemId,
		reference: referenceOf(numberOf(item.Number)),
		product: ProductName,
		details: ProductDetails,
		location: Location,
		locationDetails: LocationDetails,
		added: cardDayOf(CreatedAt)
	};
}

function referenceOf(number: number): string {
	if (number <= unnumbered) return '';
	return `INV-${String(number).padStart(referenceDigits, '0')}`;
}
