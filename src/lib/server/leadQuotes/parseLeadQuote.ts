import type { FeeBasis, LeadQuote, LeadQuoteLine } from '$lib/data/leadQuoteRules';
import type { QuoteLinePrice } from '$lib/data/quotes/quoteLinePrice';
import type { LineVatRate } from '$lib/data/vat/lineVatRates';

type Figure = number | string;

type LeadQuoteLineRow = {
	position: number;
	name: string;
	delivers: string;
	timing: string;
	fee_basis: FeeBasis;
	fee_amount: number | string | null;
	fee_note: string;
	quantity: Figure | null;
	unit_price: Figure | null;
	discount_percent: Figure;
	income_account_id: string | null;
	cost_centre_id: string | null;
	vat_rate: LineVatRate;
	vat_percent: Figure;
};

/** A quote as the database gives it, with its lines embedded. */
export type LeadQuoteRow = {
	id: string;
	version: number;
	title: string;
	introduction: string;
	terms: string;
	prepared_on: string;
	valid_until: string | null;
	filed_at: string;
	lead_quote_lines: LeadQuoteLineRow[];
};

export function parseLeadQuote(row: LeadQuoteRow): LeadQuote {
	const lines = [...row.lead_quote_lines].sort((first, second) => first.position - second.position);
	return {
		id: row.id,
		version: row.version,
		title: row.title,
		introduction: row.introduction,
		terms: row.terms,
		preparedOn: row.prepared_on,
		validUntil: row.valid_until,
		filedAt: row.filed_at,
		lines: lines.map(parseLine)
	};
}

function parseLine(row: LeadQuoteLineRow): LeadQuoteLine {
	return {
		name: row.name,
		delivers: row.delivers,
		timing: row.timing,
		feeBasis: row.fee_basis,
		feeAmount: row.fee_amount === null ? null : Number(row.fee_amount),
		feeNote: row.fee_note,
		price: priceOf(row),
		vatRate: row.vat_rate,
		vatPercent: Number(row.vat_percent)
	};
}

/** The price a line's fee was worked out from, or null for a line filed with its fee alone. */
function priceOf(row: LeadQuoteLineRow): QuoteLinePrice | null {
	const { quantity, unit_price: unitPrice } = row;
	if (quantity === null || unitPrice === null) return null;
	return {
		quantity: Number(quantity),
		unitPrice: Number(unitPrice),
		discountPercent: Number(row.discount_percent),
		incomeAccountId: row.income_account_id,
		costCentreId: row.cost_centre_id
	};
}
