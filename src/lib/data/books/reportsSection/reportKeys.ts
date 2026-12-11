/** Every report the Reports section lists, by the key its address and the connector name it by. */
export const ReportKeys = {
	trialBalance: 'trial-balance',
	profitAndLoss: 'profit-and-loss',
	balanceSheet: 'balance-sheet',
	profitByProject: 'profit-by-project',
	agedDebts: 'aged-debts',
	agedBills: 'aged-bills'
} as const;

export type ReportKey = (typeof ReportKeys)[keyof typeof ReportKeys];

export const reportKeys: ReportKey[] = Object.values(ReportKeys);

export function isReportKey(candidate: string): candidate is ReportKey {
	return (reportKeys as string[]).includes(candidate);
}

/** The reports in the order the section lists them: the ledger's own first, then who owes and who is owed. */
export function inReportOrder<Report extends { key: string }>(reports: Report[]): Report[] {
	const placeOf = (report: Report) => (reportKeys as string[]).indexOf(report.key);
	return [...reports].sort((first, second) => placeOf(first) - placeOf(second));
}
