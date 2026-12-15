import { keptDayOf } from '../labour/labourFigures';
import { publicLiabilityCoverOf } from './publicLiabilityCover';

/** One compliance document as the portal kept it against a company. */
export type ArchivedComplianceDocument = {
	documentId: string;
	subcontractorId: string;
	kind: string;
	fileName: string;
	expiresOn: string;
	blobPath: string;
	publicLiabilityCover: number | null;
	isCurrent: boolean;
};

const insuranceWord = 'insurance';

/** A document from its archived row; the version in force is the one nothing superseded. */
export function archivedComplianceDocumentOf(fields: Record<string, string>): ArchivedComplianceDocument {
	return {
		documentId: fields.ComplianceDocumentId ?? '',
		subcontractorId: fields.SubcontractorId ?? '',
		kind: fields.Kind ?? '',
		fileName: fields.FileName ?? '',
		expiresOn: keptDayOf(fields.ExpiresAt),
		blobPath: fields.BlobPath ?? '',
		publicLiabilityCover: publicLiabilityCoverOf(fields.PublicLiabilityCover),
		isCurrent: (fields.SupersededAt ?? '') === ''
	};
}

/** Whether the document's kind names insurance, as the portal read it. */
export function isInsurance(document: ArchivedComplianceDocument): boolean {
	return document.kind.toLowerCase().includes(insuranceWord);
}
