import type { KeptRow } from '../financials/financialsExport';
import { numberOf } from '../labour/labourFigures';
import { poundsAndPenceOf, quantityOf } from './stockFigures';

/** One line of a job's bill of quantities, as the portal's table showed it. */
export type BoqLineRow = {
	boqLineItemId: string;
	description: string;
	discipline: string;
	costCode: string;
	quantity: string;
	unit: string;
	rate: string;
	total: string;
	supplier: string;
	status: string;
	lineTotal: number;
};

const disciplineNames = ['Architectural', 'Structural', 'Mechanical (M&E)', 'Electrical (M&E)', 'Plumbing (M&E)', 'External works', 'Joinery', 'Finishes', 'Other'];
const statusNames = ['Needed', 'Ordered', 'Delivered'];

/** A project's bill of quantities lines in the order the portal kept them, each supplier named from the directory. */
export function boqLinesOf(lines: KeptRow[], companies: KeptRow[]): BoqLineRow[] {
	const companyNames = new Map(companies.map((company) => [company.SubcontractorId?.toLowerCase(), company.CompanyName ?? '']));
	return lines.map((line) => boqLineOf(line, companyNames.get(line.SupplierId?.toLowerCase()) ?? ''));
}

/** The bill's total across its lines. */
export function billTotalOf(rows: BoqLineRow[]): string {
	return poundsAndPenceOf(rows.reduce((total, row) => total + row.lineTotal, 0));
}

function boqLineOf(line: KeptRow, supplier: string): BoqLineRow {
	const lineTotal = numberOf(line.Quantity) * numberOf(line.RateValue);
	const { BoqLineItemId = '', Description = '', CostCode = '', Unit = '' } = line;
	return {
		boqLineItemId: BoqLineItemId,
		description: Description,
		discipline: disciplineNames[numberOf(line.Discipline)] ?? line.Discipline ?? '',
		costCode: CostCode,
		quantity: quantityOf(line.Quantity),
		unit: Unit,
		rate: poundsAndPenceOf(numberOf(line.RateValue)),
		total: poundsAndPenceOf(lineTotal),
		supplier,
		status: statusNames[numberOf(line.Status)] ?? line.Status ?? '',
		lineTotal
	};
}
