import type { SupabaseClient } from '@supabase/supabase-js';
import { CisSubmissionStanding } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import type { CisVerification } from '$lib/data/books/cis/govTalk/cisVerification';
import { findLatestCisVerification } from './transactionEngine/cisVerifications';
import { readTestSender, transactionEngineNotSetUp } from './transactionEngine/transactionEngineAccess';

/** A supplier's verification with HMRC for its page: the latest sending, whether it waits or can be sent, and why YBT cannot reach HMRC yet. */
export type CisVerificationOnPage = {
	verification: CisVerification | null;
	isWaitingForHmrc: boolean;
	canVerifyWithHmrc: boolean;
	transactionEngineNotSetUp: string | null;
};

export async function readCisVerificationOnPage(supabase: SupabaseClient, organisationId: string, supplierId: string): Promise<CisVerificationOnPage> {
	const verification = await findLatestCisVerification(supabase, organisationId, supplierId);
	const isWaitingForHmrc = verification?.standing === CisSubmissionStanding.waiting;
	const isSetUp = readTestSender() !== null;
	return {
		verification,
		isWaitingForHmrc,
		canVerifyWithHmrc: isSetUp && !isWaitingForHmrc,
		transactionEngineNotSetUp: isSetUp ? null : transactionEngineNotSetUp
	};
}
