import { describe, expect, it } from 'vitest';
import { bodyWithClose, closeIn, closeNotOneParagraph, noCloseToReplace } from './approachClose';

const signOff = 'Nigel Reilly\nYour Business Today';
const opening = "Hi Faye,\n\nI'm Nigel from Your Business Today.\n\nAn AI-first business costs less to run.";
const oldClose = 'I would like to meet you. Could I come to The Crescent next week?';
const newClose = 'I would love to talk about it. If that interests you, just reply to this email.';
const optOutLine = 'Not for you? Reply "no thanks" and I won\'t email again.';

describe('rewriting the close of an approach alone', () => {
	it('replaces the paragraph before the sign-off and keeps every other word', () => {
		const body = `${opening}\n\n${oldClose}\n\n${signOff}`;
		expect(bodyWithClose(body, newClose)).toEqual({ body: `${opening}\n\n${newClose}\n\n${signOff}` });
	});

	it('keeps a line after the sign-off word for word', () => {
		const body = `${opening}\n\n${oldClose}\n\n${signOff}\n\n${optOutLine}`;
		expect(bodyWithClose(body, newClose)).toEqual({ body: `${opening}\n\n${newClose}\n\n${signOff}\n\n${optOutLine}` });
	});

	it('refuses an email whose sign-off has no paragraph before its close', () => {
		expect(bodyWithClose(`${oldClose}\n\n${signOff}\n\n${optOutLine}`, newClose)).toEqual({ refusal: noCloseToReplace });
	});

	it('refuses a close of more than one paragraph', () => {
		expect(bodyWithClose(`${opening}\n\n${oldClose}\n\n${signOff}`, 'One.\n\nTwo.')).toEqual({ refusal: closeNotOneParagraph });
	});

	it('refuses an email with no sign-off from the meeting host', () => {
		expect(bodyWithClose(`${opening}\n\n${oldClose}\n\nJames`, newClose)).toEqual({ refusal: noCloseToReplace });
	});
});

describe('reading the close an email has now', () => {
	it('gives the paragraph before the sign-off', () => {
		expect(closeIn(`${opening}\n\n${oldClose}\n\n${signOff}`)).toBe(oldClose);
	});

	it('gives nothing when the host has not signed the email', () => {
		expect(closeIn(`${opening}\n\n${oldClose}\n\nJames`)).toBeNull();
	});
});
