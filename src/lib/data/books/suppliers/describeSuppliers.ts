import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { SupplierBill, SupplierWithBills } from './supplierRegister';
import { subcontractorsGroup, supplierGroupLabels } from './supplierRules';
import { describeCisRegistration } from '$lib/data/books/cis/describeCisRegistration';

const singleBill = 1;

const billCountWords = (count: number) => (count === singleBill ? '1 bill' : `${count} bills`);

const cisWords = (supplier: SupplierWithBills) => (supplier.cis === null && supplier.group !== subcontractorsGroup ? '' : `; ${describeCisRegistration(supplier.cis)}`);

/** One supplier in a sentence: its name, group, email, id, bills, what is owed to it and, for a subcontractor, its CIS standing. */
export function describeSupplier(supplier: SupplierWithBills): string {
	const { name, group, email, id, billCount, owed } = supplier;
	const emailWords = email === '' ? '' : `, ${email}`;
	return `${name} (${supplierGroupLabels[group]}${emailWords}; id ${id}): ${billCountWords(billCount)}, ${formatPoundsAndPence(owed)} owed${cisWords(supplier)}`;
}

const listed = (supplier: SupplierWithBills) => `- ${describeSupplier(supplier)}`;

export function describeSupplierRegister(organisationName: string, suppliers: SupplierWithBills[]): string {
	if (suppliers.length === 0) return `${organisationName}'s supplier register is empty; a supplier goes on it with its first cost or add_supplier.`;
	return [`${organisationName}'s suppliers:`, ...suppliers.map(listed)].join('\n');
}

function billLine(bill: SupplierBill): string {
	const reference = bill.reference === '' ? 'no reference' : `ref ${bill.reference}`;
	const due = bill.dueOn === null ? 'no due day' : `due ${formatBritishDate(bill.dueOn)}`;
	const paid = bill.paidOn === null ? 'unpaid' : `paid ${formatBritishDate(bill.paidOn)}`;
	const file = bill.fileUrl === '' ? '' : `, bill at ${bill.fileUrl}`;
	const what = `${formatBritishDate(bill.expenseDate)} ${bill.description}`.trim();
	return `- ${what}: ${formatPoundsAndPence(bill.amount)}, ${reference}, ${due}, ${paid}${file} (cost id ${bill.expenseId})`;
}

/** A supplier with every bill kept against it, newest first. */
export function describeSupplierWithBills(supplier: SupplierWithBills): string {
	const { bills } = supplier;
	const billLines = bills.length === 0 ? ['No bills are kept against it yet.'] : bills.map(billLine);
	return [describeSupplier(supplier), ...billLines].join('\n');
}
