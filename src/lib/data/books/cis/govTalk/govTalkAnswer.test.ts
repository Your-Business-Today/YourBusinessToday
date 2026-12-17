import { describe, expect, it } from 'vitest';
import { GovTalkStanding, govTalkAnswerOf, govTalkErrorWordsOf } from './govTalkAnswer';

const messageDetails = (qualifier: string, pollInterval = '10') =>
	`<Header><MessageDetails><Class>IR-CIS-CIS300MR</Class><Qualifier>${qualifier}</Qualifier><Function>submit</Function>` +
	`<CorrelationID>46DCD4CC7E194088B99857931C185829</CorrelationID>` +
	`<ResponseEndPoint PollInterval="${pollInterval}">https://test-transaction-engine.tax.service.gov.uk/poll</ResponseEndPoint></MessageDetails></Header>`;
const envelope = (inside: string) => `<?xml version="1.0"?><GovTalkMessage xmlns="http://www.govtalk.gov.uk/CM/envelope">${inside}</GovTalkMessage>`;

describe("the Transaction Engine's answer", () => {
	it('reads an acknowledgement as waiting, with where and when to ask again', () => {
		const answer = govTalkAnswerOf(envelope(`${messageDetails('acknowledgement')}<GovTalkDetails><Keys/></GovTalkDetails><Body/>`));
		expect(answer).toMatchObject({
			standing: GovTalkStanding.acknowledged,
			correlationId: '46DCD4CC7E194088B99857931C185829',
			pollAddress: 'https://test-transaction-engine.tax.service.gov.uk/poll',
			pollIntervalSeconds: 10
		});
	});

	it("reads HMRC's business response with its words", () => {
		const body = '<Body><SuccessResponse xmlns="http://www.inlandrevenue.gov.uk/SuccessResponse"><Message code="0000">Thank you for your submission</Message></SuccessResponse></Body>';
		const answer = govTalkAnswerOf(envelope(`${messageDetails('response')}${body}`));
		expect(answer).toMatchObject({ standing: GovTalkStanding.answered, body: 'Thank you for your submission' });
	});

	it('reads an error with each error by its number and words', () => {
		const error = '<GovTalkErrors><Error><RaisedBy>Gateway</RaisedBy><Number>1046</Number><Type>fatal</Type><Text>Authentication Failure</Text></Error></GovTalkErrors>';
		const answer = govTalkAnswerOf(envelope(`${messageDetails('error')}<GovTalkDetails><Keys/>${error}</GovTalkDetails><Body/>`));
		if (typeof answer === 'string') throw new Error(answer);
		expect(govTalkErrorWordsOf(answer.errors)).toBe('1046: Authentication Failure');
	});

	it('never asks again sooner than ten seconds', () => {
		const answer = govTalkAnswerOf(envelope(messageDetails('acknowledgement', '1')));
		expect(answer).toMatchObject({ pollIntervalSeconds: 10 });
	});

	it('refuses an answer with no Qualifier it knows', () => {
		expect(govTalkAnswerOf('<html>Service unavailable</html>')).toContain('no Qualifier');
	});
});
