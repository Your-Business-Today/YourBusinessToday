import { keptDateOf } from '../variations/variationReadings';
import type { ArchivedDefect } from './archivedDefect';

/** The directory company a defect was sent to, as the Subcontractors table kept it. */
export type DefectSupplier = { companyName: string; contactName: string; contactEmail: string };

const notAssigned = 'Not assigned';
const notSent = 'Not sent';

/** The directory's companies by their id. */
export function suppliersOf(companyRows: Record<string, string>[]): Map<string, DefectSupplier> {
	const entries = companyRows.map(
		(fields) =>
			[
				fields.SubcontractorId ?? '',
				{ companyName: fields.CompanyName ?? '', contactName: fields.ContactName ?? '', contactEmail: fields.ContactEmail ?? '' }
			] as const
	);
	return new Map(entries);
}

/** The company a defect names, when the directory kept it. */
export function supplierOf({ subcontractorId }: ArchivedDefect, suppliers: Map<string, DefectSupplier>): DefectSupplier | null {
	if (subcontractorId === '') return null;
	return suppliers.get(subcontractorId) ?? null;
}

/** The register's Supplier column: the company, else Not assigned. */
export function supplierNameOf(supplier: DefectSupplier | null): string {
	return supplier === null ? notAssigned : supplier.companyName;
}

/** The register's Sent column: the day it went to the supplier, else Not sent. */
export function sentTextOf({ sentToSupplierAt }: ArchivedDefect): string {
	return sentToSupplierAt === '' ? notSent : keptDateOf(sentToSupplierAt);
}

/** A defect as its register row shows it. */
export type DefectRow = ArchivedDefect & { supplierName: string; sentText: string };

/** A register row from a defect and the directory. */
export function defectRowOf(defect: ArchivedDefect, suppliers: Map<string, DefectSupplier>): DefectRow {
	return { ...defect, supplierName: supplierNameOf(supplierOf(defect, suppliers)), sentText: sentTextOf(defect) };
}
