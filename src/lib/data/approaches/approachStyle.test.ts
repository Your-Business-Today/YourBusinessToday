import { describe, expect, it } from 'vitest';
import { approachStyleRefusal } from './approachStyle';

const subject = 'Making Active Connect an AI-first contractor';

describe('how an approach must read', () => {
	it('keeps short clear sentences, hyphenated words included', () => {
		expect(approachStyleRefusal(subject, "Hi Mark,\n\nI'm Nigel from Your Business Today. We turn businesses into AI-first companies.")).toBeNull();
	});

	it('refuses ", and", dashes, James and long sentences', () => {
		expect(approachStyleRefusal(subject, 'You do forecourts, and EV chargers.')).toContain('", and"');
		expect(approachStyleRefusal(subject, 'You do forecourts – and chargers.')).toContain('dash');
		expect(approachStyleRefusal(subject, 'You do forecourts - and chargers.')).toContain('dash');
		expect(approachStyleRefusal(subject, "I'm James from Your Business Today.")).toContain('Nigel Reilly');
		expect(approachStyleRefusal(subject, `${'word '.repeat(30)}end.`)).toContain('over 25 words');
	});
});
