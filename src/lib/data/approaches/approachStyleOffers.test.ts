import { describe, expect, it } from 'vitest';
import { approachStyleRefusal, redraftStyleRefusal } from './approachStyle';

const subject = 'Making Active Connect an AI-first contractor';

describe('what an approach may offer and how it may be declined', () => {
	it.each([
		"Or if you'd rather keep to email, what job would you automate first?",
		'What would you like to automate first?',
		'If you could hand one job over, which would you automate first in the New Year?'
	])('keeps a question asking the reader what they would automate first: %s', (question) => {
		expect(approachStyleRefusal(subject, `Hi Mark,\n\n${question}`)).toBeNull();
	});

	it.each([
		'Shall I send what we would automate first?',
		'You automate first with us.',
		'What would you automate first? I will come back with what we would automate first.',
		'Would you like us to automate one job?'
	])('refuses an offer to automate one thing first, however it is put: %s', (offer) => {
		expect(approachStyleRefusal(subject, `Hi Mark,\n\n${offer}`)).toContain('automate one thing first');
	});

	it.each([
		'Not for you? Reply "no thanks" and I won\'t email again.',
		'Reply "no thanks" and I will not write to you again.',
		'You can unsubscribe at any time.'
	])('refuses an opt-out line of its own, since the site adds one beneath every email: %s', (optOut) => {
		expect(redraftStyleRefusal(subject, `Hi Mark,\n\nYour site teams run on paper.\n\nNigel Reilly\n\n${optOut}`)).toContain('how to opt out');
	});

	it('keeps an invitation to answer yes or no, which is not an opt-out', () => {
		expect(redraftStyleRefusal('', 'If you fancy it, just reply "Yes". If you\'re not ready, that\'s fine. Just reply "No".')).toBeNull();
	});
});
