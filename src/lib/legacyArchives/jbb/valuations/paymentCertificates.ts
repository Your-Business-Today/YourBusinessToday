import { keptAmountOf, poundsOf, totalOf } from './valuationFigures';
import { counted } from '../requests/requestRegister';
import type { ArchivedProject } from '../projects/archivedProject';

/** A payment certificate the client's side issued, as the register listed it. */
export type ArchivedPaymentCertificate = {
	certificateId: string;
	projectId: string;
	number: string;
	certifiedAmount: number | null;
	isOverpaymentRecovered: boolean;
	issuedOn: string;
	claimName: string;
	fileName: string;
	blobRef: string;
};

/** The certificates of one project under its heading, with how many there are and what they certified. */
export type CertificateGroup = { key: string; title: string; summary: string; certificates: ArchivedPaymentCertificate[] };

/** A certificate from its kept row; its claim named as the claim picker named it, a dash where it answers none. */
export function archivedPaymentCertificateOf(fields: Record<string, string>, claimNames: Map<string, string>): ArchivedPaymentCertificate {
	const keptAmount = (fields.CertifiedAmount ?? '').trim();
	const certifiedAmount = keptAmount === '' ? null : keptAmountOf(fields, 'CertifiedAmount');
	return {
		certificateId: fields.PaymentCertificateId ?? '',
		projectId: fields.ProjectId ?? '',
		number: (fields.CertificateNumber ?? '').trim(),
		certifiedAmount,
		isOverpaymentRecovered: certifiedAmount !== null && certifiedAmount < 0,
		issuedOn: fields.IssuedDate ?? '',
		claimName: claimNames.get(fields.ValuationClaimId ?? '') ?? '—',
		fileName: (fields.FileName ?? '').trim(),
		blobRef: (fields.BlobRef ?? '').trim()
	};
}

/** The register grouped by project in the portal's work order, each group's certificates newest issued first. */
export function certificateGroupsOf(certificates: ArchivedPaymentCertificate[], projects: ArchivedProject[]): CertificateGroup[] {
	const known = projects.filter((project) => certificates.some((certificate) => certificate.projectId === project.projectId));
	const knownIds = new Set(known.map((project) => project.projectId));
	const unknownIds = [...new Set(certificates.map((certificate) => certificate.projectId))].filter((id) => !knownIds.has(id));
	const knownHeadings = known.map((project) => [project.projectId, `${project.reference} — ${project.name}`]);
	const headings = [...knownHeadings, ...unknownIds.map((id) => [id, id])];
	return headings.map(([projectId, title]) => groupOf(projectId, title, certificates));
}

/** How many certificates there are across the projects, as the register's subtitle said. */
export function registerSubtitleOf(certificates: ArchivedPaymentCertificate[]): string {
	return `${counted(certificates.length, 'certificate')} across all projects on record.`;
}

function groupOf(projectId: string, title: string, certificates: ArchivedPaymentCertificate[]): CertificateGroup {
	const own = certificates.filter((certificate) => certificate.projectId === projectId);
	const certified = totalOf(own, (certificate) => certificate.certifiedAmount ?? 0);
	return {
		key: projectId,
		title,
		summary: `${counted(own.length, 'certificate')} · ${poundsOf(certified)} certified`,
		certificates: own.sort((first, second) => second.issuedOn.localeCompare(first.issuedOn))
	};
}
