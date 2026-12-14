import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';

export type TaxMonth = { index: number; endsOn: string; dueOn: string };

const monthsInTaxYear = 12;
const aprilIndex = 3;

function isoDateOf(date: Date): string {
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${date.getFullYear()}-${month}-${day}`;
}

/** The twelve CIS tax months of the year, each ending on the 5th, with the day its statement is due. */
export function taxMonthsOf(rules: TaxYearRules): TaxMonth[] {
	const [startYear] = rules.taxYear.split('/').map(Number);
	const { taxMonthEndsOnDay, statementDueDaysAfterTaxMonth } = rules.constructionIndustryScheme;
	return Array.from({ length: monthsInTaxYear }, (_, index) => {
		const endMonth = aprilIndex + index + 1;
		return {
			index,
			endsOn: isoDateOf(new Date(startYear, endMonth, taxMonthEndsOnDay)),
			dueOn: isoDateOf(new Date(startYear, endMonth, taxMonthEndsOnDay + statementDueDaysAfterTaxMonth))
		};
	});
}

export function lastEndedMonthIndex(months: TaxMonth[], today: string): number {
	const ended = months.filter((month) => month.endsOn < today);
	return ended.length === 0 ? 0 : ended.length - 1;
}

export function nextStatementDue(months: TaxMonth[], today: string): TaxMonth | null {
	return months.find((month) => month.dueOn >= today) ?? null;
}
