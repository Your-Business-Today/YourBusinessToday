import type { ApproachBatch, ApproachSending, ProspectApproach } from '$lib/data/approaches/approach';
import type { ApproachState, BatchOutcome } from '$lib/data/approaches/approachRules';
import type { ParagraphFinding } from '$lib/data/prospectResearch/researchTopics';

export const approachTables = {
	batches: 'approach_batches',
	approaches: 'prospect_approaches',
	sending: 'approach_sending',
	readyToApproach: 'picked_prospects_ready_to_approach',
	suppressed: 'suppressed_companies'
} as const;

export const approachColumns = 'id, batch_id, company_number, to_email, subject, body, state, drafted_at, drafted_by, sent_at, opted_out_at, opt_out_token, redraft_asked_at, redraft_note, paragraph_findings, covered_company_numbers';

export const batchColumns = 'id, opened_at, outcome, reviewed_at, is_sent_automatically';

/** One row of prospect_approaches; the firm's name is the register's, filled in by whoever reads it, or left blank. */
export function parseApproachRow(row: Record<string, unknown>): ProspectApproach {
	return {
		id: row.id as string,
		batchId: row.batch_id as string,
		companyNumber: row.company_number as string,
		toEmail: row.to_email as string,
		subject: row.subject as string,
		body: row.body as string,
		state: row.state as ApproachState,
		draftedAt: row.drafted_at as string,
		draftedBy: (row.drafted_by ?? null) as string | null,
		sentAt: (row.sent_at ?? null) as string | null,
		optedOutAt: (row.opted_out_at ?? null) as string | null,
		optOutToken: row.opt_out_token as string,
		redraftAskedAt: (row.redraft_asked_at ?? null) as string | null,
		redraftNote: (row.redraft_note ?? null) as string | null,
		paragraphFindings: (row.paragraph_findings ?? null) as ParagraphFinding[] | null,
		coveredCompanyNumbers: (row.covered_company_numbers ?? []) as string[],
		firmName: ''
	};
}

export function parseBatchRow(row: Record<string, unknown>): ApproachBatch {
	return {
		id: row.id as string,
		openedAt: row.opened_at as string,
		outcome: (row.outcome ?? null) as BatchOutcome | null,
		reviewedAt: (row.reviewed_at ?? null) as string | null,
		isSentAutomatically: row.is_sent_automatically === true
	};
}

export function parseSendingRow(row: Record<string, unknown> | null): ApproachSending {
	if (row === null) return { isAutomatic: false, switchedBy: null, switchedAt: null, dailyPace: null };
	return {
		isAutomatic: row.is_automatic === true,
		switchedBy: (row.switched_by ?? null) as string | null,
		switchedAt: (row.switched_at ?? null) as string | null,
		dailyPace: (row.daily_pace ?? null) as number | null
	};
}
