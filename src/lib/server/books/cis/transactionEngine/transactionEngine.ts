import { govTalkAnswerOf, type GovTalkAnswer } from '$lib/data/books/cis/govTalk/govTalkAnswer';
import { BooksRefusal } from '$lib/server/books/booksRefusal';

const xmlContent = { 'Content-Type': 'text/xml; charset=utf-8' };

/** Posts one GovTalk message to the Transaction Engine and reads its answer, refusing when the answer cannot be read. */
export async function postToTransactionEngine(address: string, xml: string): Promise<GovTalkAnswer> {
	const response = await fetch(address, { method: 'POST', headers: xmlContent, body: xml });
	const answerXml = await response.text();
	const answer = govTalkAnswerOf(answerXml);
	if (typeof answer === 'string') throw new BooksRefusal(`HMRC's Transaction Engine answered ${response.status}: ${answer}`);
	return answer;
}
