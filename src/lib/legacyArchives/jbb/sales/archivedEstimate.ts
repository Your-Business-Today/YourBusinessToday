import type { BadgeTone } from '$lib/components/site/badgeTones';
import { archiveHref } from '../jbbArchiveSite';
import { estimateStatusNameOf, estimateStatusToneOf } from './leadWords';

/** One estimate on a lead as the portal's LeadEstimates table kept it. */
export type ArchivedEstimate = {
	estimateId: string;
	leadId: string;
	number: number;
	reference: string;
	href: string;
	scope: string;
	architectName: string;
	priceDueOn: string;
	budgetMentioned: string;
	total: string;
	notes: string;
	status: string;
	statusName: string;
	statusTone: BadgeTone;
	submittedAt: string;
	createdByEmail: string;
	createdAt: string;
	executiveSummary: string;
	buildTime: string;
	exclusions: string;
	houseModel: string;
	houseModelSource: string;
	houseModelSetAt: string;
};

const referenceDigits = 4;

/** An estimate from its kept row. */
export function archivedEstimateOf(fields: Record<string, string>): ArchivedEstimate {
	const estimateId = fields.EstimateId ?? '';
	const leadId = fields.LeadId ?? '';
	const number = Number(fields.Number ?? '');
	const status = fields.Status ?? '';
	return {
		estimateId,
		leadId,
		number,
		reference: `EST-${String(number).padStart(referenceDigits, '0')}`,
		href: archiveHref(`/sales/leads/${leadId}/estimates/${estimateId}`),
		scope: fields.Scope ?? '',
		architectName: fields.ArchitectName ?? '',
		priceDueOn: fields.PriceDueOn ?? '',
		budgetMentioned: fields.BudgetMentioned ?? '',
		total: fields.Total ?? '',
		notes: fields.Notes ?? '',
		status,
		statusName: estimateStatusNameOf(status),
		statusTone: estimateStatusToneOf(status),
		submittedAt: fields.SubmittedAt ?? '',
		createdByEmail: fields.CreatedByEmail ?? '',
		createdAt: fields.CreatedAt ?? '',
		...documentOf(fields)
	};
}

function documentOf(fields: Record<string, string>) {
	return {
		executiveSummary: fields.ExecutiveSummary ?? '',
		buildTime: fields.BuildTime ?? '',
		exclusions: fields.Exclusions ?? '',
		houseModel: fields.HouseModelJson ?? '',
		houseModelSource: fields.HouseModelSource ?? '',
		houseModelSetAt: fields.HouseModelSetAt ?? ''
	};
}

/** A lead's estimates, newest first, as its Estimates panel listed them. */
export function estimatesNewestFirst(estimates: ArchivedEstimate[]): ArchivedEstimate[] {
	return [...estimates].sort((first, second) => second.number - first.number);
}
