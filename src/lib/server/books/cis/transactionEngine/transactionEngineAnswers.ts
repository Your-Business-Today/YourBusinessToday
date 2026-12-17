import { CisSubmissionStanding } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { govTalkDeleteXmlOf, govTalkPollXmlOf, type HeldGovTalkMessage } from '$lib/data/books/cis/govTalk/govTalkFollowUps';
import { GovTalkStanding, govTalkErrorWordsOf, type GovTalkAnswer } from '$lib/data/books/cis/govTalk/govTalkAnswer';
import { postToTransactionEngine } from './transactionEngine';
import { testTransactionEngine } from './transactionEngineAccess';

/** HMRC's answer as it is kept: accepted or refused, and HMRC's words. */
export type KeptTransactionEngineAnswer = { standing: CisSubmissionStanding; hmrcAnswer: string };

/** Asks the Transaction Engine, at the address it gave, whether HMRC has answered the held message. */
export async function pollTransactionEngine(held: HeldGovTalkMessage, pollAddress: string | null): Promise<GovTalkAnswer> {
	return postToTransactionEngine(pollAddress ?? testTransactionEngine.pollAddress, govTalkPollXmlOf(held));
}

/** HMRC's answer to keep: its words when accepted, its errors by number when refused. */
export function keptAnswerOf(answer: GovTalkAnswer): KeptTransactionEngineAnswer {
	const isAccepted = answer.standing === GovTalkStanding.answered;
	const standing = isAccepted ? CisSubmissionStanding.accepted : CisSubmissionStanding.refused;
	const hmrcAnswer = isAccepted ? answer.body : govTalkErrorWordsOf(answer.errors) || answer.body;
	return { standing, hmrcAnswer };
}

/** Deletes the Transaction Engine's copy of an answered message, as its protocol asks; a failure here loses nothing kept. */
export async function clearFromTransactionEngine(held: HeldGovTalkMessage): Promise<void> {
	await postToTransactionEngine(testTransactionEngine.submitAddress, govTalkDeleteXmlOf(held)).catch(() => null);
}
