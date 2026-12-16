import { VariationStatuses, statusNameOf } from './variationWords';

/** One variation as the portal's VariationOrderQuotes table kept it: one record with one number through every stage. */
export type ArchivedVariation = {
	variationId: string;
	projectId: string;
	requestId: string;
	number: number;
	displayNumber: string;
	reference: string;
	variationRef: string;
	title: string;
	status: string;
	statusName: string;
	isApproved: boolean;
	isRejected: boolean;
	shownValue: string;
	approvedValue: string;
	issuedAt: string;
	approvedAt: string;
	draftLinesJson: string;
	costCode: string;
	createdAt: string;
	selectedSubcontractorId: string;
	fields: Record<string, string>;
};

/** A variation from its archived row. */
export function archivedVariationOf(fields: Record<string, string>): ArchivedVariation {
	const status = fields.Status ?? '';
	const number = Number(fields.Number ?? '');
	const variationRef = (fields.VariationRef ?? '').trim();
	const isApproved = status === VariationStatuses.approved;
	return {
		variationId: fields.VariationOrderQuoteId ?? '',
		projectId: fields.ProjectId ?? '',
		requestId: fields.RequestId ?? '',
		number,
		displayNumber: variationRef !== '' ? variationRef : `V${number}`,
		reference: fields.Reference ?? '',
		variationRef,
		title: fields.Title ?? '',
		status,
		statusName: statusNameOf(status),
		isApproved,
		isRejected: status === VariationStatuses.rejected,
		shownValue: (isApproved ? fields.Value : fields.EstimatedValue) ?? '',
		approvedValue: fields.Value ?? '',
		issuedAt: fields.IssuedAt ?? '',
		approvedAt: fields.ApprovedAt ?? '',
		draftLinesJson: fields.DraftLinesJson ?? '',
		costCode: (fields.CostCode ?? '').trim(),
		createdAt: fields.CreatedAt ?? '',
		selectedSubcontractorId: fields.SelectedSubcontractorId ?? '',
		fields
	};
}

/** The variations highest number first, as the register listed them. */
export function inRegisterOrder(variations: ArchivedVariation[]): ArchivedVariation[] {
	return [...variations].sort((first, second) => second.number - first.number);
}
