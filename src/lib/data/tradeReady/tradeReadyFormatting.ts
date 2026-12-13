import { formatWholePounds } from '$lib/data/taxCalculator/taxCalculatorFormatting';

const percentInWhole = 100;

export function formatPounds(amount: number): string {
	return formatWholePounds(Math.abs(amount));
}

export function formatRate(rate: number): string {
	return `${Math.round(rate * percentInWhole)}%`;
}

export function formatShortDate(isoDate: string): string {
	const [year, month, day] = isoDate.split('-');
	return `${day}/${month}/${year}`;
}

export function amountTypedIn(typed: string): number | null {
	const digits = typed.replace(/[^0-9.]/g, '');
	const amount = Number.parseFloat(digits);
	return Number.isNaN(amount) ? null : amount;
}

export function asWidth(share: number): string {
	return `${Math.round(share * percentInWhole)}%`;
}

export function todayAsIsoDate(): string {
	const today = new Date();
	const month = String(today.getMonth() + 1).padStart(2, '0');
	const day = String(today.getDate()).padStart(2, '0');
	return `${today.getFullYear()}-${month}-${day}`;
}
