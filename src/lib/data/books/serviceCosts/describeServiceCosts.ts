import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { describeMonth, type MonthKey } from '$lib/data/books/monthKey';
import type { ServiceCostEntry, ServiceCostLine } from './serviceCostLines';

const wrongCompanyFlag = 'PAID BY THE WRONG COMPANY';
const noShouldPay = 'who should pay is not set';

function describeBill(cost: ServiceCostEntry, nameOf: (organisationId: string) => string): string {
	const reference = cost.billReference === '' ? '' : `, ${cost.billReference}`;
	return `  - ${formatBritishDate(cost.billedOn)}: ${formatPoundsAndPence(cost.amount)} paid by ${nameOf(cost.payerOrganisationId)}, from ${cost.readFrom}${reference}`;
}

function describeLine(line: ServiceCostLine, nameOf: (organisationId: string) => string): string[] {
	const shouldPay = line.shouldPay === null ? noShouldPay : `should pay: ${line.shouldPay}`;
	const flag = line.isPaidByWrongCompany ? ` — ${wrongCompanyFlag}` : '';
	if (line.costs.length === 0) return [`- ${line.title} (${line.service}): no bill this month; ${shouldPay}`];
	const heading = `- ${line.title} (${line.service}): ${formatPoundsAndPence(line.total)}, paid by ${line.paidBy.join(' and ')}; ${shouldPay}${flag}`;
	return [heading, ...line.costs.map((cost) => describeBill(cost, nameOf))];
}

/** The register for a month as the connector answers it: each service's bills and payers, with every mismatch flagged. */
export function describeServiceCosts(month: MonthKey, lines: ServiceCostLine[], companyNames: Map<string, string>): string {
	const nameOf = (organisationId: string) => companyNames.get(organisationId) ?? organisationId;
	const flagged = lines.filter((line) => line.isPaidByWrongCompany).map((line) => line.title);
	const flagSentence = flagged.length === 0 ? 'No service is paid by the wrong company.' : `Paid by the wrong company: ${flagged.join(', ')}.`;
	const companies = [...companyNames].map(([id, name]) => `- ${name}: ${id}`);
	return [`The services register for ${describeMonth(month)}. ${flagSentence}`, ...lines.flatMap((line) => describeLine(line, nameOf)), '', 'Companies, by id:', ...companies].join('\n');
}
