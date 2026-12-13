import { describe, expect, it } from 'vitest';
import { secondStepSentence } from './secondStepSentence';

describe('the sentence for a person\'s two-step sign-in', () => {
	it.each([
		[null, 'Off: your password alone signs you in'],
		['authenticator_app', 'On, with an authenticator app'],
		['emailed_code', 'On, with a code emailed to sam@example.test']
	] as const)('for %s', (method, sentence) => {
		expect(secondStepSentence(method, 'sam@example.test')).toBe(sentence);
	});
});
