import type { SupabaseClient } from '@supabase/supabase-js';
import type { CisReturnSubmission, CisSubmissionStanding } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import type { TaxMonth } from '$lib/data/books/cis/taxMonths';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const submissionsTable = 'books_cis_return_submissions';

type SubmissionRow = {
	id: string;
	tax_month: string;
	correlation_id: string;
	poll_address: string | null;
	poll_interval_seconds: number;
	standing: CisSubmissionStanding;
	hmrc_answer: string;
	irmark: string;
	is_test: boolean;
	sent_at: string;
	answered_at: string | null;
};

/** The latest sending of each tax month's return, by its tax month; none before 0501 has run. */
export async function findCisReturnSubmissions(supabase: SupabaseClient, organisationId: string): Promise<Map<TaxMonth, CisReturnSubmission>> {
	const latest = new Map<TaxMonth, CisReturnSubmission>();
	const { data, error } = await supabase.from(submissionsTable).select('*').eq('organisation_id', organisationId).order('sent_at', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return latest;
	if (error !== null) throw error;
	(data as SubmissionRow[]).forEach((row) => latest.set(row.tax_month, fromSubmissionRow(row)));
	return latest;
}

/** What is kept when a return is sent: everything but its id and the times the table sets. */
export type CisReturnSent = Omit<CisReturnSubmission, 'id' | 'sentAt' | 'answeredAt'>;

/** Keeps a new sending, by whom, and answers it as kept. */
export async function keepCisReturnSent(supabase: SupabaseClient, organisationId: string, sent: CisReturnSent, sentBy: string): Promise<void> {
	const { taxMonth, correlationId, pollAddress, pollIntervalSeconds, standing, hmrcAnswer, irmark, isTest } = sent;
	const row = {
		organisation_id: organisationId,
		tax_month: taxMonth,
		correlation_id: correlationId,
		poll_address: pollAddress,
		poll_interval_seconds: pollIntervalSeconds,
		standing,
		hmrc_answer: hmrcAnswer,
		irmark,
		is_test: isTest,
		sent_by: sentBy
	};
	const { error } = await supabase.from(submissionsTable).insert(row);
	if (error !== null) throw error;
}

/** Keeps HMRC's answer to a sending: where it now stands and HMRC's words. */
export async function keepCisReturnAnswer(supabase: SupabaseClient, submissionId: string, answer: { standing: CisSubmissionStanding; hmrcAnswer: string }): Promise<void> {
	const answered = { standing: answer.standing, hmrc_answer: answer.hmrcAnswer, answered_at: new Date().toISOString() };
	const { error } = await supabase.from(submissionsTable).update(answered).eq('id', submissionId);
	if (error !== null) throw error;
}

function fromSubmissionRow(row: SubmissionRow): CisReturnSubmission {
	return {
		id: row.id,
		taxMonth: row.tax_month,
		correlationId: row.correlation_id,
		pollAddress: row.poll_address,
		pollIntervalSeconds: row.poll_interval_seconds,
		standing: row.standing,
		hmrcAnswer: row.hmrc_answer,
		irmark: row.irmark,
		isTest: row.is_test,
		sentAt: row.sent_at,
		answeredAt: row.answered_at
	};
}
