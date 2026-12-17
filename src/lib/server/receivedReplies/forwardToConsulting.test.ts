import { describe, expect, it } from 'vitest';
import { forwardedReplyOf } from './forwardToConsulting';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

const reply: ReceivedReply = {
	resendEmailId: 'e-1',
	fromEmail: 'sam@brightwell-joinery.co.uk',
	toEmails: ['consulting@reply.yourbusiness.today'],
	subject: 'Re: Your quotes',
	textBody: 'Happy to hear more.',
	htmlBody: '',
	headers: {}
};

describe('a received reply as it reaches consulting', () => {
	const attachments = [{ filename: 'quote.pdf', content: 'cGRm' }];
	const forwarded = forwardedReplyOf(reply, attachments);

	it('goes to consulting with its own subject, words and files', () => {
		expect(forwarded).toMatchObject({
			to: 'consulting@yourbusiness.today',
			subject: reply.subject,
			text: reply.textBody,
			attachments
		});
	});

	it('is answered straight back to the person who wrote it', () => {
		expect(forwarded.replyTo).toBe(reply.fromEmail);
	});

	it('leaves out a body the reply did not have', () => {
		expect(forwarded.html).toBeUndefined();
	});
});
