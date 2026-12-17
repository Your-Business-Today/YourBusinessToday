import type { SupabaseClient } from '@supabase/supabase-js';
import type { CisSubmissionStanding } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import type { CisVerification } from '$lib/data/books/cis/govTalk/cisVerification';
import type { SubcontractorKind } from '$lib/data/books/cis/govTalk/subcontractorIdentity';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { KeptTransactionEngineAnswer } from './transactionEngineAnswers';

const verificationsTable = 'books_cis_verifications';

type VerificationRow = {
	id: string;
	supplier_id: string;
	subcontractor_kind: SubcontractorKind;
	unique_taxpayer_reference: string;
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

/** The supplier's latest verification with HMRC, or null when it has none or before 0502 has run. */
export async function findLatestCisVerification(supabase: SupabaseClient, organisationId: string, supplierId: string): Promise<CisVerification | null> {
	const { data, error } = await supabase
		.from(verificationsTable)
		.select('*')
		.eq('organisation_id', organisationId)
		.eq('supplier_id', supplierId)
		.order('sent_at', { ascending: false })
		.limit(1);
	if (isSchemaNotYetMigrated(error)) return null;
	if (error !== null) throw error;
	const [row] = data as VerificationRow[];
	return row === undefined ? null : fromVerificationRow(row);
}

/** What is kept when a subcontractor is sent to verify: everything but its id and the times the table sets. */
export type CisVerificationSent = Omit<CisVerification, 'id' | 'sentAt' | 'answeredAt'>;

/** Keeps a new sending, by whom. */
export async function keepCisVerificationSent(supabase: SupabaseClient, organisationId: string, sent: CisVerificationSent, sentBy: string): Promise<void> {
	const row = {
		organisation_id: organisationId,
		supplier_id: sent.supplierId,
		subcontractor_kind: sent.subcontractorKind,
		unique_taxpayer_reference: sent.uniqueTaxpayerReference,
		correlation_id: sent.correlationId,
		poll_address: sent.pollAddress,
		poll_interval_seconds: sent.pollIntervalSeconds,
		standing: sent.standing,
		hmrc_answer: sent.hmrcAnswer,
		irmark: sent.irmark,
		is_test: sent.isTest,
		sent_by: sentBy
	};
	const { error } = await supabase.from(verificationsTable).insert(row);
	if (error !== null) throw error;
}

/** Keeps HMRC's answer to a sending: where it now stands and HMRC's words. */
export async function keepCisVerificationAnswer(supabase: SupabaseClient, verificationId: string, answer: KeptTransactionEngineAnswer): Promise<void> {
	const answered = { standing: answer.standing, hmrc_answer: answer.hmrcAnswer, answered_at: new Date().toISOString() };
	const { error } = await supabase.from(verificationsTable).update(answered).eq('id', verificationId);
	if (error !== null) throw error;
}

function fromVerificationRow(row: VerificationRow): CisVerification {
	return {
		id: row.id,
		supplierId: row.supplier_id,
		subcontractorKind: row.subcontractor_kind,
		uniqueTaxpayerReference: row.unique_taxpayer_reference,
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
