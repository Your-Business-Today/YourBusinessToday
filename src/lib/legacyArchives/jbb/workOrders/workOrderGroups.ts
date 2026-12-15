import type { KeptRow } from '../financials/financialsExport';
import { isKeptTrue, numberOf, roundedToPence } from '../labour/labourFigures';
import type { OrderLineRow } from './workOrderLines';

/** One row of the tab: the lines of a cost centre or a supplier, with their totals. */
export type OrderGroup = {
	key: string;
	code: string;
	name: string;
	isInMaster: boolean;
	orderCount: number;
	workOrderIds: string[];
	committed: number;
	knownCommitted: number;
	paid: number;
	invoiced: number;
	isPaidKnown: boolean;
	rows: OrderLineRow[];
};

export const unassignedCode = '(unassigned)';
export const unknownSupplier = '(unknown supplier)';
export const notInMaster = '(not in cost-code master)';

type Centre = { name: string; sortOrder: number };
type Rank = { band: number; sortOrder: number; label: string };

const bands = { inMaster: 0, outsideMaster: 1, unassigned: 2 } as const;

/** The live orders' lines grouped by cost centre, master centres first in the master's order, unassigned last. */
export function groupsByCostCentre(rows: OrderLineRow[], costCentres: KeptRow[]): OrderGroup[] {
	const master = masterOf(costCentres);
	const grouped = groupBy(rows, (row) => row.costCode.toLowerCase() || unassignedCode);
	const ranked = [...grouped.entries()].map(([key, groupRows]) => {
		const [{ costCode: code }] = groupRows;
		const centre = master.get(key);
		const rank = rankOf(key, code, centre);
		return { rank, group: groupOf(key, code, centre?.name ?? notInMaster, centre !== undefined, groupRows) };
	});
	return ranked.sort((first, second) => compareRanks(first.rank, second.rank)).map(({ group }) => group);
}

/** The live orders' lines grouped by the company each order was placed with, by name. */
export function groupsBySupplier(rows: OrderLineRow[], supplierNameOf: (row: OrderLineRow) => string): OrderGroup[] {
	const nameOf = (row: OrderLineRow) => supplierNameOf(row) || unknownSupplier;
	const grouped = groupBy(rows, (row) => nameOf(row).toLowerCase());
	const groups = [...grouped.entries()].map(([key, groupRows]) => groupOf(key, '', nameOf(groupRows[0]), true, groupRows));
	return groups.sort((first, second) => first.name.localeCompare(second.name));
}

function masterOf(costCentres: KeptRow[]): Map<string, Centre> {
	const active = costCentres.filter((centre) => isKeptTrue(centre.IsActive));
	return new Map(active.map((centre) => [(centre.Code ?? '').trim().toLowerCase(), { name: centre.Name ?? '', sortOrder: numberOf(centre.SortOrder) }]));
}

function rankOf(key: string, code: string, centre: Centre | undefined): Rank {
	if (key === unassignedCode) return { band: bands.unassigned, sortOrder: 0, label: key };
	if (centre === undefined) return { band: bands.outsideMaster, sortOrder: 0, label: code };
	return { band: bands.inMaster, sortOrder: centre.sortOrder, label: code };
}

function compareRanks(first: Rank, second: Rank): number {
	return first.band - second.band || first.sortOrder - second.sortOrder || first.label.localeCompare(second.label);
}

function groupBy(rows: OrderLineRow[], keyOf: (row: OrderLineRow) => string): Map<string, OrderLineRow[]> {
	const grouped = new Map<string, OrderLineRow[]>();
	for (const row of rows) grouped.set(keyOf(row), [...(grouped.get(keyOf(row)) ?? []), row]);
	return grouped;
}

function groupOf(key: string, code: string, name: string, isInMaster: boolean, rows: OrderLineRow[]): OrderGroup {
	const sum = (amountOf: (row: OrderLineRow) => number, kept = rows) => roundedToPence(kept.reduce((total, row) => total + amountOf(row), 0));
	const knownRows = rows.filter((row) => row.isPaymentKnown);
	const workOrderIds = [...new Set(rows.map((row) => row.workOrderId))];
	return {
		key,
		code: key === unassignedCode ? unassignedCode : code,
		name,
		isInMaster,
		orderCount: workOrderIds.length,
		workOrderIds,
		committed: sum((row) => row.lineTotal),
		knownCommitted: sum((row) => row.lineTotal, knownRows),
		paid: sum((row) => row.paid),
		invoiced: sum((row) => row.invoicedShare),
		isPaidKnown: knownRows.length > 0,
		rows
	};
}
