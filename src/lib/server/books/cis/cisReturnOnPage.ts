import type { SupabaseClient } from '@supabase/supabase-js';
import { error } from '@sveltejs/kit';
import type { CisReturn } from '$lib/data/books/cis/cisReturn';
import { CisSubmissionStanding, type CisReturnSubmission } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { isTaxMonthOver } from '$lib/data/books/cis/taxMonths';
import { ukToday } from '$lib/data/ukClock';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readCisReturn } from './cisReturns';
import { findCisReturnSubmissions } from './transactionEngine/cisReturnSubmissions';
import { readTestSender, transactionEngineNotSetUp } from './transactionEngine/transactionEngineAccess';

const httpNotFound = 404;

/**
 * A tax month's return for its page: whether it can be marked filed or sent to HMRC now, its latest sending, and why
 * YBT cannot reach HMRC's Transaction Engine yet, or not found when the month is not one.
 */
export type CisReturnOnPage = {
	cisReturn: CisReturn;
	canMarkFiled: boolean;
	submission: CisReturnSubmission | null;
	canSendToHmrc: boolean;
	isWaitingForHmrc: boolean;
	transactionEngineNotSetUp: string | null;
};

export async function readCisReturnOnPage(supabase: SupabaseClient, organisationId: string, taxMonth: string): Promise<CisReturnOnPage> {
	const cisReturn = await readCisReturn(supabase, organisationId, taxMonth).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such tax month.');
		throw failure;
	});
	const { filed } = cisReturn;
	const canMarkFiled = isTaxMonthOver(taxMonth, ukToday()) && filed === null;
	const submission = (await findCisReturnSubmissions(supabase, organisationId)).get(taxMonth) ?? null;
	const standing = submission?.standing ?? null;
	const isWaitingForHmrc = standing === CisSubmissionStanding.waiting;
	const isSetUp = readTestSender() !== null;
	const canSendToHmrc = canMarkFiled && isSetUp && !isWaitingForHmrc && standing !== CisSubmissionStanding.accepted;
	return { cisReturn, canMarkFiled, submission, canSendToHmrc, isWaitingForHmrc, transactionEngineNotSetUp: isSetUp ? null : transactionEngineNotSetUp };
}
