import type { XmlElement } from '$lib/data/books/cis/govTalk/canonicalXml';
import { acknowledgementRefusalOf, CisSubmissionStanding } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { govTalkSubmissionXmlOf, type GovTalkClass, type GovTalkSender } from '$lib/data/books/cis/govTalk/govTalkMessage';
import { GovTalkStanding, govTalkErrorWordsOf } from '$lib/data/books/cis/govTalk/govTalkAnswer';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { irmarkOf } from './irmark';
import { postToTransactionEngine } from './transactionEngine';
import { testTransactionEngine } from './transactionEngineAccess';

/** One CIS message to send: its class, its sender, the PAYE keys it is filed under and its IRenvelope with or without the IRmark. */
export type TransactionEngineMessage = {
	messageClass: GovTalkClass;
	sender: GovTalkSender;
	keys: XmlElement;
	irEnvelopeWith: (irmark: string | null) => XmlElement;
};

/** What the Transaction Engine said on taking a message, as it is kept: where to ask again, waiting or refused, and HMRC's words. */
export type TransactionEngineReceipt = {
	correlationId: string;
	pollAddress: string;
	pollIntervalSeconds: number;
	standing: CisSubmissionStanding;
	hmrcAnswer: string;
	irmark: string;
	isTest: boolean;
};

/** Sends the message with its IRmark to HMRC's test service and reads the acknowledgement, refusing one too long to keep. */
export async function sendToTransactionEngine(message: TransactionEngineMessage): Promise<TransactionEngineReceipt> {
	const { messageClass, sender, keys, irEnvelopeWith } = message;
	const irmark = irmarkOf(irEnvelopeWith(null));
	const xml = govTalkSubmissionXmlOf({ messageClass, sender, keys, irEnvelope: irEnvelopeWith(irmark) });
	const answer = await postToTransactionEngine(testTransactionEngine.submitAddress, xml);
	const isRefused = answer.standing === GovTalkStanding.refused;
	const { correlationId, pollIntervalSeconds, errors } = answer;
	const pollAddress = answer.pollAddress ?? testTransactionEngine.pollAddress;
	refuseWhen(acknowledgementRefusalOf(correlationId, pollAddress));
	const standing = isRefused ? CisSubmissionStanding.refused : CisSubmissionStanding.waiting;
	return { correlationId, pollAddress, pollIntervalSeconds, standing, hmrcAnswer: govTalkErrorWordsOf(errors), irmark, isTest: sender.isTest };
}

/** The refusal to give once a refused message is kept, naming what was refused, or null when it is waiting. */
export function receiptRefusalOf(receipt: TransactionEngineReceipt, what: string): string | null {
	if (receipt.standing !== CisSubmissionStanding.refused) return null;
	return `HMRC's Transaction Engine refused ${what}: ${receipt.hmrcAnswer}`;
}
