import { csvLine } from '$lib/data/csvLine';
import type { BooksStatement } from '../page/booksStatements';
import type { StatementRow } from '../page/statementRows';

const byteOrderMarkForSpreadsheets = '﻿';
const lineBreak = '\r\n';
const formulaOpeners = /^[=+\-@\t\r]/;
const textMark = "'";
const decimalPlaces = 2;

/** A name a spreadsheet keeps as words: one that would open a formula is marked as text, so nothing in it runs. */
function inertText(text: string): string {
	return formulaOpeners.test(text) ? textMark + text : text;
}

const figureText = (amount: number | null | undefined) => (amount === null || amount === undefined ? '' : amount.toFixed(decimalPlaces));

function rowCells(row: StatementRow, figureCount: number): string[] {
	const { label, figures } = row;
	const amounts = Array.from({ length: figureCount }, (_, position) => figureText(figures[position]?.amount));
	return [inertText(label), ...amounts];
}

/** A report as a CSV file a spreadsheet opens: its heading line, then a line for each row, figures to the penny. */
export function reportCsvOf(statement: BooksStatement): string {
	const { nameLabel, figureLabels, rows } = statement;
	const heading = [nameLabel, ...figureLabels].map(inertText);
	const lines = [heading, ...rows.map((row) => rowCells(row, figureLabels.length))].map(csvLine);
	return byteOrderMarkForSpreadsheets + lines.join(lineBreak) + lineBreak;
}

/** The file a report downloads as: what it is and the last day it covers. */
export function reportFileNameOf(statement: BooksStatement, lastDay: string): string {
	return `${statement.key}-${lastDay}.csv`;
}
