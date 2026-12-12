import type { DocumentFact, DocumentLine, DocumentParty, HowToPay } from '$lib/data/books/invoiceDocument';
import { lineFiguresOf, type LineFigure } from '$lib/data/books/invoiceLineFigures';
import { escapeHtml } from '$lib/data/escapeHtml';
import { invoiceEmailStyles as styles } from './invoiceEmailStyles';

const lineBreak = /\r?\n/g;
const space = / /g;
const spaceGmailCannotReadAcross = ' &zwnj;';

/** Text as the email prints it: escaped, its own line breaks kept. */
export function printedText(text: string): string {
	return escapeHtml(text).replace(lineBreak, '<br />');
}

/**
 * An address as plain text: Gmail turns anything that reads as a street or a postcode into a Google Maps link, and a
 * zero-width non-joiner after each space keeps it from reading one without changing what the customer sees.
 */
export function unlinkedText(text: string): string {
	return escapeHtml(text).replace(space, spaceGmailCannotReadAcross).replace(lineBreak, '<br />');
}

/** A company the invoice names, under its heading: name, address, email and the facts it states. */
export function partyBlock(heading: string, party: DocumentParty): string {
	const address = party.address === '' ? '' : `<p style="${styles.detail}">${unlinkedText(party.address)}</p>`;
	const email = party.email === '' ? '' : `<p style="${styles.detail}">${escapeHtml(party.email)}</p>`;
	return `
		<p style="${styles.label}">${escapeHtml(heading)}</p>
		<p style="${styles.partyName}">${escapeHtml(party.name)}</p>
		${address}${email}${partyFactsBlock(party.facts)}`;
}

/** A company's own facts, its registered office among them, with nothing in them Gmail can make a map link of. */
function partyFactsBlock(facts: DocumentFact[]): string {
	return facts.map((fact) => `<p style="${styles.detail}">${escapeHtml(fact.label)}: <strong>${unlinkedText(fact.value)}</strong></p>`).join('');
}

/** Labelled facts, one a line: "Sort code: 12-34-56". */
export function factsBlock(facts: DocumentFact[]): string {
	return facts.map((fact) => `<p style="${styles.detail}">${escapeHtml(fact.label)}: <strong>${escapeHtml(fact.value)}</strong></p>`).join('');
}

/** The lines as a plain table every mail program draws, with the totals beneath and what is still to pay. */
export function linesTable(lines: DocumentLine[], totalFacts: DocumentFact[], owingFacts: DocumentFact[]): string {
	const columns = lineFiguresOf(lines);
	const head = ['Description', ...columns.map((column) => column.heading)].map((label, column) => headCell(label, column > 0)).join('');
	const labelSpan = columns.length;
	const footRows = [...totalFacts, ...owingFacts].map((fact) => totalRow(labelSpan, fact)).join('');
	const rows = lines.map((line) => lineRow(line, columns)).join('');
	return `
		<table role="presentation" style="${styles.table}">
			<thead><tr>${head}</tr></thead>
			<tbody>${rows}</tbody>
			<tfoot>${footRows}</tfoot>
		</table>`;
}

/** How the customer pays: the seller's instructions, the bank details and what to quote. */
export function howToPayBlock(howToPay: HowToPay): string {
	const instructions = howToPay.instructions === '' ? '' : `<p style="${styles.detail}">${printedText(howToPay.instructions)}</p>`;
	return `
		<p style="${styles.label}">How to pay</p>
		${instructions}${factsBlock(howToPay.bankFacts)}
		<p style="${styles.detail}">When you pay, quote <strong>${escapeHtml(howToPay.quote)}</strong>.</p>`;
}

function headCell(label: string, isFigure: boolean): string {
	return `<th style="${isFigure ? styles.headFigure : styles.headCell}">${label}</th>`;
}

function lineRow(line: DocumentLine, columns: LineFigure[]): string {
	const figures = columns.map((column) => `<td style="${styles.figure}">${escapeHtml(column.figureOf(line))}</td>`).join('');
	return `<tr><td style="${styles.cell}">${printedText(line.description)}</td>${figures}</tr>`;
}

function totalRow(labelSpan: number, fact: DocumentFact): string {
	const label = `<td colspan="${labelSpan}" style="${styles.totalCell}">${escapeHtml(fact.label)}</td>`;
	return `<tr>${label}<td style="${styles.totalFigure}">${escapeHtml(fact.value)}</td></tr>`;
}
