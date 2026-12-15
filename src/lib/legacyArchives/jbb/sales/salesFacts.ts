import { inWholePounds } from '../requests/wholePounds';
import { keptDateOf, keptTextOf } from '../variations/variationReadings';
import type { ArchivedEstimate } from './archivedEstimate';
import type { ArchivedLead } from './archivedLead';

type Fact = { label: string; value: string };

const lineBreak = '\n';

/** The lead's Details panel, in the order the portal's page put it. */
export function leadFactsOf(lead: ArchivedLead): Fact[] {
	const facts = [
		{ label: 'Contact', value: linesOf([keptTextOf(lead.contactName), lead.contactEmail, lead.contactPhone]) },
		{ label: 'Company / practice', value: linesOf([keptTextOf(lead.companyName), lead.prospectKindName]) },
		{ label: 'Property / site', value: linesOf([keptTextOf(lead.propertyAddress), lead.postcode]) },
		{ label: 'Estimated value', value: inWholePounds(lead.estimatedValue) },
		{ label: 'Owner', value: keptTextOf(lead.ownerEmail) },
		{ label: 'Found by', value: lead.foundBy },
		{ label: 'Captured', value: linesOf([keptDateOf(lead.capturedAt), `${lead.stageName} since ${keptDateOf(lead.stageChangedAt)}`]) }
	];
	if (lead.lostReason.trim() === '') return facts;
	return [...facts, { label: 'Why lost', value: lead.lostReason }];
}

/** The estimate's Details panel: the lead it prices and the figures. */
export function estimateFactsOf(lead: ArchivedLead, estimate: ArchivedEstimate): Fact[] {
	return [
		{ label: 'Property', value: `${keptTextOf(lead.propertyAddress)} ${lead.postcode}`.trim() },
		{ label: 'Contact', value: keptTextOf(lead.name) },
		{ label: 'Architect', value: keptTextOf(estimate.architectName) },
		{ label: 'Price due', value: keptDateOf(estimate.priceDueOn) },
		{ label: 'Budget mentioned', value: inWholePounds(estimate.budgetMentioned) },
		{ label: 'Total', value: estimate.total === '' ? 'Not yet priced' : inWholePounds(estimate.total) },
		{ label: 'Internal notes', value: keptTextOf(estimate.notes) }
	];
}

/** What the estimate document says: the three texts printed after its project page. */
export function estimateWritingOf(estimate: ArchivedEstimate): Fact[] {
	return [
		{ label: 'Executive summary', value: keptTextOf(estimate.executiveSummary) },
		{ label: 'Build time', value: keptTextOf(estimate.buildTime) },
		{ label: 'Exclusions', value: keptTextOf(estimate.exclusions) }
	];
}

function linesOf(lines: string[]): string {
	return lines.filter((line) => line.trim() !== '').join(lineBreak);
}
