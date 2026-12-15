import { keptDateOf } from '../variations/variationReadings';
import type { ArchivedDefect } from './archivedDefect';
import type { DefectSupplier } from './defectSuppliers';

type Fact = { label: string; value: string };

const notAssigned = 'Not assigned';
const notYet = 'Not yet';
const notADirectoryRecord = 'Not a directory record';

/** The facts on a defect's page, in the order the portal's details card put them. */
export function defectFactsOf(defect: ArchivedDefect, supplier: DefectSupplier | null): Fact[] {
	const facts = [
		{ label: 'Supplier', value: supplierTextOf(defect, supplier) },
		{ label: 'Sent to supplier', value: sentFactOf(defect) },
		{ label: 'Raised', value: raisedFactOf(defect) }
	];
	if (defect.resolvedAt === '') return facts;
	return [...facts, { label: 'Resolved', value: keptDateOf(defect.resolvedAt) }];
}

function supplierTextOf({ assignedToEmail }: ArchivedDefect, supplier: DefectSupplier | null): string {
	if (supplier !== null) return supplierLineOf(supplier);
	const assignee = assignedToEmail.trim();
	if (assignee !== '') return `${assignee} · ${notADirectoryRecord}`;
	return notAssigned;
}

function supplierLineOf({ companyName, contactName, contactEmail }: DefectSupplier): string {
	const parts = [companyName, contactName, contactEmail].map((part) => part.trim());
	return parts.filter((part) => part !== '').join(' · ');
}

function sentFactOf({ sentToSupplierAt, sentToSupplierBy }: ArchivedDefect): string {
	if (sentToSupplierAt === '') return notYet;
	const sentOn = keptDateOf(sentToSupplierAt);
	return sentToSupplierBy === '' ? sentOn : `${sentOn} by ${sentToSupplierBy}`;
}

function raisedFactOf({ raisedAt, isFromDailyLog, raisedByEmail }: ArchivedDefect): string {
	const raisedOn = keptDateOf(raisedAt);
	return isFromDailyLog && raisedByEmail !== '' ? `${raisedOn} — from the daily log of ${raisedByEmail}` : raisedOn;
}
