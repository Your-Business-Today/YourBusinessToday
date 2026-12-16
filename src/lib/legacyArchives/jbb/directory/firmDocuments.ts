import { keptDayOf } from '../labour/labourFigures';
import { isBelowPublicLiabilityRequirement, publicLiabilityCoverOf, publicLiabilityCoverText } from '../compliance/publicLiabilityCover';
import { statusOn, type ComplianceStatus } from '../compliance/complianceStanding';

/** One of a firm's compliance documents as its page listed it, current or replaced. */
export type FirmDocument = {
	documentId: string;
	kind: string;
	version: number;
	fileName: string;
	fileId: string | null;
	uploadedOn: string;
	expiresOn: string;
	replacedOn: string;
	publicLiabilityCover: string;
	isBelowPublicLiability: boolean;
	status: ComplianceStatus;
};

/** The firm's documents, current ones by kind and replaced ones by kind then newest version. */
export type FirmDocuments = { current: FirmDocument[]; replaced: FirmDocument[] };

/** A firm's documents read from the export, each opening its stored file where the archive kept it. */
export function firmDocumentsOf(rows: Record<string, string>[], asAtDay: string, fileIds: Map<string, string>): FirmDocuments {
	const documents = rows.map((fields) => firmDocumentOf(fields, asAtDay, fileIds)).sort(byKindThenNewest);
	return {
		current: documents.filter((document) => document.replacedOn === ''),
		replaced: documents.filter((document) => document.replacedOn !== '')
	};
}

function firmDocumentOf(fields: Record<string, string>, asAtDay: string, fileIds: Map<string, string>): FirmDocument {
	const cover = publicLiabilityCoverOf(fields.PublicLiabilityCover);
	const expiresOn = keptDayOf(fields.ExpiresAt);
	return {
		documentId: fields.ComplianceDocumentId ?? '',
		kind: fields.Kind ?? '',
		version: Number(fields.Version ?? '1'),
		fileName: fields.FileName ?? '',
		fileId: fileIds.get(fields.BlobPath ?? '') ?? null,
		uploadedOn: keptDayOf(fields.UploadedAt),
		expiresOn,
		replacedOn: keptDayOf(fields.SupersededAt),
		publicLiabilityCover: publicLiabilityCoverText(cover),
		isBelowPublicLiability: isBelowPublicLiabilityRequirement(cover),
		status: statusOn(expiresOn, asAtDay)
	};
}

function byKindThenNewest(one: FirmDocument, other: FirmDocument): number {
	const byKind = one.kind.toLowerCase().localeCompare(other.kind.toLowerCase());
	if (byKind !== 0) return byKind;
	return other.version - one.version;
}
