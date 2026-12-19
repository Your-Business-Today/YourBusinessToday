import { describe, expect, it } from 'vitest';
import { toolFailureSentence, transientFailureSentence } from './toolFailureSentence';

describe('toolFailureSentence', () => {
	it('names a duplicate rather than calling it transient', () => {
		expect(toolFailureSentence({ code: '23505' })).toBe('That would duplicate something that already exists.');
	});

	it('keeps the transient sentence for a failure it cannot name', () => {
		const sentence = toolFailureSentence(new Error('network'));
		expect(sentence).toBe(transientFailureSentence);
	});
});
