import {
	blankDetails,
	blankLine,
	lineKinds,
	type InvoiceCis,
	type InvoiceDetails,
	type InvoiceDraft,
	type InvoiceLine,
	type InvoiceVat
} from '$lib/data/tradeReady/invoice/invoiceDraft';

function todayAsIsoDate(): string {
	const today = new Date();
	const month = String(today.getMonth() + 1).padStart(2, '0');
	const day = String(today.getDate()).padStart(2, '0');
	return `${today.getFullYear()}-${month}-${day}`;
}

const twoLinesToStart: InvoiceLine[] = [blankLine(lineKinds.labour), blankLine(lineKinds.materials)];

/** The invoice being built, kept on the person's own device and never sent anywhere. */
export class InvoiceOnDevice {
	details = $state<InvoiceDetails>({ ...blankDetails });
	lines = $state<InvoiceLine[]>(twoLinesToStart);
	cis = $state<InvoiceCis | undefined>(undefined);
	vat = $state<InvoiceVat | undefined>(undefined);

	recall(remembered: Partial<InvoiceDraft>): void {
		const { lines, cis, vat, ...details } = remembered;
		const merged = { ...blankDetails, ...details };
		this.details = { ...merged, date: merged.date === '' ? todayAsIsoDate() : merged.date };
		this.lines = lines === undefined || lines.length === 0 ? twoLinesToStart : lines;
		this.cis = cis;
		this.vat = vat;
	}

	draftWith(cis: InvoiceCis, vat: InvoiceVat): InvoiceDraft {
		return { ...this.details, lines: this.lines, cis, vat };
	}

	get remembered(): Partial<InvoiceDraft> {
		const { details, lines, cis, vat } = this;
		return { ...details, lines, cis, vat };
	}

	changeLine(index: number, change: Partial<InvoiceLine>): void {
		this.lines = this.lines.map((line, lineIndex) => (lineIndex === index ? { ...line, ...change } : line));
	}

	addLine(): void {
		this.lines = [...this.lines, blankLine(lineKinds.labour)];
	}

	removeLine(index: number): void {
		this.lines = this.lines.filter((_, lineIndex) => lineIndex !== index);
	}
}
