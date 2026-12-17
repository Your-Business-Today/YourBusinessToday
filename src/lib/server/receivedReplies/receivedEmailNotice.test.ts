import { describe, expect, it } from 'vitest';
import { receivedEmailIdOf } from './receivedEmailNotice';

describe('the received email a webhook call is about', () => {
	it('is the email id of an email.received event', () => {
		expect(receivedEmailIdOf('{"type":"email.received","data":{"email_id":"e-1"}}')).toBe('e-1');
	});

	it.each([
		['another event', '{"type":"email.sent","data":{"email_id":"e-1"}}'],
		['no email id', '{"type":"email.received","data":{}}'],
		['an id that is not text', '{"type":"email.received","data":{"email_id":7}}'],
		['a body that is not JSON', 'not json'],
		['an empty body', 'null']
	])('is nothing for %s', (_case, body) => {
		expect(receivedEmailIdOf(body)).toBeNull();
	});
});
