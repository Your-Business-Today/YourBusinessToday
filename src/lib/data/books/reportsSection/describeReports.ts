import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '../money';
import type { BooksStatement } from '../page/booksStatements';
import type { StatementRow } from '../page/statementRows';
import type { ReportPeriod } from '../reports/reportPeriod';

/** The reports of one organisation over one period, and the address each downloads from. */
export type ReportListing = { organisationName: string; period: ReportPeriod; reports: { statement: BooksStatement; downloadAddress: string }[] };

function rowWords(row: StatementRow, figureLabels: string[]): string {
	const { label, figures } = row;
	const figureWords = figureLabels.flatMap((figureLabel, position) => {
		const amount = figures[position]?.amount ?? null;
		return amount === null ? [] : [`${figureLabel} ${formatPoundsAndPence(amount)}`];
	});
	return figureWords.length === 0 ? `${label}:` : `- ${label}: ${figureWords.join(', ')}`;
}

export function describeReportList(listing: ReportListing): string {
	const { organisationName, period, reports } = listing;
	const heading = `${organisationName}'s reports for ${formatBritishDate(period.start)} to ${formatBritishDate(period.end)}:`;
	const lines = reports.map(({ statement, downloadAddress }) => `- ${statement.key}: ${statement.title}, ${statement.caption}. Download: ${downloadAddress}`);
	return [heading, ...lines, 'read_report reads any of them, by its key.'].join('\n');
}

export function describeReport(organisationName: string, statement: BooksStatement, downloadAddress: string): string {
	const { title, caption, figureLabels, rows } = statement;
	const heading = `${organisationName}'s ${title.toLowerCase()}, ${caption}.`;
	const lines = rows.map((row) => rowWords(row, figureLabels));
	const body = lines.length === 0 ? ['Nothing to report.'] : lines;
	return [heading, ...body, `Download as a spreadsheet: ${downloadAddress}`].join('\n');
}
