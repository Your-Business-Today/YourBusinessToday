import { createHash } from 'node:crypto';
import type { InvoiceLine } from '$lib/server/books/invoiceRecord';
import { noVat } from '$lib/data/vat/lineVatRates';

/** What a draft holds that an approver agrees to: who it bills, and each line as it prints and posts. */
type ApprovedDraft = { customerId: string; dates: string[]; lines: InvoiceLine[] };

const vatParts = (line: InvoiceLine) => (line.vatRate === noVat ? [] : [line.vatRate, line.vatPercent]);

const lineParts = (line: InvoiceLine) => [line.description, line.quantity, line.unitPrice, line.incomeAccountId, line.costCentreId, ...vatParts(line)];

/** A fingerprint of the draft as it stands, so an approval holds for that draft and no changed one. */
export function draftFingerprintOf(draft: ApprovedDraft): string {
	const held = JSON.stringify([draft.customerId, draft.dates, draft.lines.map(lineParts)]);
	return createHash('sha256').update(held).digest('hex');
}
