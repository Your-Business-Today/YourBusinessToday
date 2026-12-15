import { numberOf } from '../labour/labourFigures';

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const quantity = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 4, useGrouping: false });

/** A sum as the portal's Money showed it, to the penny: "£1,234.50". */
export function poundsAndPenceOf(amount: number): string {
	return pounds.format(amount);
}

/** A kept quantity as the portal wrote it, its trailing places trimmed: "12.5". */
export function quantityOf(kept: string | undefined): string {
	return quantity.format(numberOf(kept));
}
