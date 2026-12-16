import { keptDateOf, keptTextOf } from '../variations/variationReadings';
import type { ArchivedHsAudit } from './hsAudits';

type Fact = { label: string; value: string };

/** The facts on an audit's report, in the order the officer's front sheet put them. */
export function hsAuditFactsOf(audit: ArchivedHsAudit): Fact[] {
	return [
		{ label: 'Type', value: audit.typeName },
		{ label: 'Inspection date', value: keptDateOf(audit.inspectionDate) },
		{ label: 'Safety officer', value: keptTextOf(audit.safetyOfficer) },
		{ label: 'Site manager', value: keptTextOf(audit.siteManager) },
		{ label: 'No. of site operatives', value: keptTextOf(audit.siteOperatives) },
		{ label: 'Previous audit score', value: audit.previousScoreText },
		{ label: 'Framework version', value: keptTextOf(audit.templateVersion) },
		{ label: 'Issued', value: keptDateOf(audit.issuedAt) }
	];
}

/** What the officer wrote on the report: the work in hand and any further comments. */
export function hsAuditWritingOf(audit: ArchivedHsAudit): Fact[] {
	return [
		{ label: 'Summary of work activities', value: keptTextOf(audit.summary) },
		{ label: 'Any further comments', value: keptTextOf(audit.furtherComments) }
	];
}
