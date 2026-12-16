import { archivedComplianceDocumentOf, type ArchivedComplianceDocument } from '../compliance/archivedComplianceDocument';
import { isBelowPublicLiabilityRequirement } from '../compliance/publicLiabilityCover';
import { readingRankOf, statusOn, type ComplianceStatus } from '../compliance/complianceStanding';

/** Where each firm's documents stood on the day of the export, and which recorded cover under £5m. */
export type FirmStandings = {
	standingOf: (firmId: string) => ComplianceStatus;
	isBelowPublicLiability: (firmId: string) => boolean;
};

const nothingOnFile: ComplianceStatus = 'missing';

/** Each firm's standing as the directory's pill read it: the worst of its current documents, Missing with none. */
export function firmStandingsOf(documentRows: Record<string, string>[], asAtDay: string): FirmStandings {
	const current = documentRows.map(archivedComplianceDocumentOf).filter((document) => document.isCurrent);
	const standings = new Map<string, ComplianceStatus>();
	const belowCover = new Set<string>();
	for (const document of current) {
		const { subcontractorId } = document;
		standings.set(subcontractorId, worseOf(standings.get(subcontractorId), statusOn(document.expiresOn, asAtDay)));
		if (isBelowCover(document)) belowCover.add(subcontractorId);
	}
	return {
		standingOf: (firmId) => standings.get(firmId) ?? nothingOnFile,
		isBelowPublicLiability: (firmId) => belowCover.has(firmId)
	};
}

function worseOf(held: ComplianceStatus | undefined, status: ComplianceStatus): ComplianceStatus {
	if (held === undefined) return status;
	if (readingRankOf(status) < readingRankOf(held)) return status;
	return held;
}

function isBelowCover(document: ArchivedComplianceDocument): boolean {
	return isBelowPublicLiabilityRequirement(document.publicLiabilityCover);
}
