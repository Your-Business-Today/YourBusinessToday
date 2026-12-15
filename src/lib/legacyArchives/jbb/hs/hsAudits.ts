import { archiveHref } from '../jbbArchiveSite';
import { auditStatusNameOf, auditStatusToneOf, auditTypeNameOf, ratingOf, scoreTextOf, type HsAuditRating } from './hsAuditWords';
import type { BadgeTone } from '$lib/components/site/badgeTones';

const referenceDigits = 4;
const referencePadding = '0';

/** One site audit as the portal's HsAudits table kept it, with the readings its pages showed. */
export type ArchivedHsAudit = {
	auditId: string;
	projectId: string;
	number: number;
	reference: string;
	statusName: string;
	statusTone: BadgeTone;
	typeName: string;
	inspectionDate: string;
	safetyOfficer: string;
	siteManager: string;
	siteOperatives: string;
	score: number | null;
	scoreText: string;
	rating: HsAuditRating | null;
	previousScoreText: string;
	templateVersion: string;
	issuedAt: string;
	summary: string;
	furtherComments: string;
	href: string;
};

/** A site audit from its kept row, referenced HSA-0001 as the portal referenced it. */
export function archivedHsAuditOf(fields: Record<string, string>): ArchivedHsAudit {
	const number = Number(fields.Number ?? '');
	const score = keptScoreOf(fields.Score);
	const auditId = fields.HsAuditId ?? '';
	const projectId = fields.ProjectId ?? '';
	return {
		auditId,
		projectId,
		number,
		reference: `HSA-${String(number).padStart(referenceDigits, referencePadding)}`,
		statusName: auditStatusNameOf(fields.Status ?? ''),
		statusTone: auditStatusToneOf(fields.Status ?? ''),
		typeName: auditTypeNameOf(fields.Type ?? ''),
		inspectionDate: fields.InspectionDate ?? '',
		safetyOfficer: fields.SafetyOfficerName ?? '',
		siteManager: fields.SiteManagerName ?? '',
		siteOperatives: fields.SiteOperativeCount ?? '',
		score,
		scoreText: scoreTextOf(score),
		rating: score === null ? null : ratingOf(score),
		previousScoreText: scoreTextOf(keptScoreOf(fields.PreviousScore)),
		templateVersion: fields.TemplateVersion ?? '',
		issuedAt: fields.IssuedAt ?? '',
		summary: fields.SummaryOfWorkActivities ?? '',
		furtherComments: fields.FurtherComments ?? '',
		href: archiveHref(`/projects/${projectId}/hs/audits/${auditId}`)
	};
}

/** The audits highest number first, as the Audits pane listed them. */
export function auditsInRegisterOrder(audits: ArchivedHsAudit[]): ArchivedHsAudit[] {
	return [...audits].sort((first, second) => second.number - first.number);
}

/** An audit's score with its band, as its pill read it: "84% · Fair"; "Not yet scored" when it had none. */
export function scorePillOf(audit: ArchivedHsAudit): string {
	const { rating, scoreText } = audit;
	if (rating === null) return 'Not yet scored';
	return `${scoreText} · ${rating.name}`;
}

function keptScoreOf(kept: string | undefined): number | null {
	const trimmed = (kept ?? '').trim();
	if (trimmed === '') return null;
	const score = Number(trimmed);
	return Number.isFinite(score) ? score : null;
}
