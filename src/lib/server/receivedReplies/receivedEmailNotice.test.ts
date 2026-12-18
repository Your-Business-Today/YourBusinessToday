import { describe, expect, it } from 'vitest';
import { receivedEmailNoticeOf } from './receivedEmailNotice';

describe('the received email a webhook call is about', () => {
	it('is the email id of an email.received event', () => {
		expect(receivedEmailNoticeOf('{"type":"email.received","data":{"email_id":"e-1"}}')).toEqual({ emailId: 'e-1', recipients: [] });
	});

	it('carries every address it was sent to, once each and in lower case', () => {
		const body = JSON.stringify({
			type: 'email.received',
			data: { email_id: 'e-2', to: ['Harbour@mail.yourbusiness.today'], cc: ['sam@firm.co.uk'], bcc: [], received_for: ['harbour@mail.yourbusiness.today', 7] }
		});
		expect(receivedEmailNoticeOf(body)).toEqual({ emailId: 'e-2', recipients: ['harbour@mail.yourbusiness.today', 'sam@firm.co.uk'] });
	});

	it.each([
		['another event', '{"type":"email.sent","data":{"email_id":"e-1"}}'],
		['no email id', '{"type":"email.received","data":{}}'],
		['an id that is not text', '{"type":"email.received","data":{"email_id":7}}'],
		['a body that is not JSON', 'not json'],
		['an empty body', 'null']
	])('is nothing for %s', (_case, body) => {
		expect(receivedEmailNoticeOf(body)).toBeNull();
	});
});
