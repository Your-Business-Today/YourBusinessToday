import type { BooksStatement } from '../page/booksStatements';
import { describeReport } from '../reportsSection/describeReports';
import { finalisedPeriodWords, type FinalisedPeriod, type FinalisedPeriodSummary } from './finalisedPeriod';
import { keptStatementList } from './keptStatements';

/** A finalised period's address on the site, for a Claude to hand over. */
export type PeriodAddresser = (periodId: string) => string;

export function describeFinalisedPeriods(organisationName: string, periods: FinalisedPeriodSummary[], addressOf: PeriodAddresser): string {
	if (periods.length === 0) return `${organisationName} has finalised no period yet.`;
	const lines = periods.map((period) => `- ${period.id}: ${finalisedPeriodWords(period)}. ${addressOf(period.id)}`);
	return [`${organisationName}'s finalised periods, the latest first:`, ...lines].join('\n');
}

const statementWords = (organisationName: string, statement: BooksStatement) => describeReport(organisationName, statement, '').replace(/\nDownload as a spreadsheet: $/, '');

export function describeFinalisedPeriod(organisationName: string, period: FinalisedPeriod, address: string): string {
	const heading = `${finalisedPeriodWords(period)}. Kept as it was finalised; it never changes. ${address}`;
	return [heading, ...keptStatementList(period.statements).map((statement) => statementWords(organisationName, statement))].join('\n\n');
}
