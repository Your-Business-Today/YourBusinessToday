import { describe, expect, it } from 'vitest';
import { bodyWithClose, closeNotOneParagraph, noCloseToReplace } from './approachClose';

const signOff = 'Nigel Reilly\nYour Business Today';
const opening = "Hi Faye,\n\nI'm Nigel from Your Business Today.\n\nAn AI-first business costs less to run.";
const oldClose = 'I would like to meet you. Could I come to The Crescent next week?';
const newClose = 'I would love to talk about it. If that interests you, just reply to this email.';

describe('rewriting the close of an approach alone', () => {
	it('replaces the paragraph before the sign-off and keeps every other word', () => {
		const body = `${opening}\n\n${oldClose}\n\n${signOff}`;
		expect(bodyWithClose(body, newClose)).toEqual({ body: `${opening}\n\n${newClose}\n\n${signOff}` });
	});

	it('refuses a close of more than one paragraph', () => {
		expect(bodyWithClose(`${opening}\n\n${oldClose}\n\n${signOff}`, 'One.\n\nTwo.')).toEqual({ refusal: closeNotOneParagraph });
	});

	it('refuses an email with no sign-off from the meeting host', () => {
		expect(bodyWithClose(`${opening}\n\n${oldClose}\n\nJames`, newClose)).toEqual({ refusal: noCloseToReplace });
	});
});
