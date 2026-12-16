import { describe, expect, it } from 'vitest';
import { pageSeen, textSeen } from './madeUpPageAsSeen';
import { wordsFromTheCode } from './wordsFromTheCode';

function codeWordsShownBy(...lines: string[]): string[] {
	return wordsFromTheCode(pageSeen({ texts: lines.map((line, index) => textSeen(line, index * 30)) }));
}

describe('words on a page that were written for the code', () => {
	it('names a missing value, a column name, an id and a machine time', () => {
		expect(codeWordsShownBy('Owner: undefined', 'Stage: lifecycle_stage.', 'Lead 44444444-4444-4444-8444-000000000001', 'Sent 2026-12-09T10:15:00Z')).toEqual([
			'The page shows "undefined", which is the code\'s word and not a person\'s.',
			'The page shows "lifecycle_stage", which is the code\'s word and not a person\'s.',
			'The page shows "44444444-4444-4444-8444-000000000001", which is the code\'s word and not a person\'s.',
			'The page shows "2026-12-09T10:15", which is the code\'s word and not a person\'s.'
		]);
	});

	it('leaves a name the page shows as code alone, such as a cookie\'s name, but still names a missing value there', () => {
		const shownAsCode = (words: string) => ({ ...textSeen(words, 0), isShownAsCode: true });
		const seen = pageSeen({ texts: [shownAsCode('frame_organisation'), shownAsCode('undefined')] });
		expect(wordsFromTheCode(seen)).toEqual(['The page shows "undefined", which is the code\'s word and not a person\'s.']);
	});

	it('leaves a person\'s words alone, an address with an underscore among them', () => {
		expect(codeWordsShownBy('Nobody at this stage yet.', 'sam_carter@example.test', 'due 9 Dec 2026, 3 days overdue', 'https://example.test/a_page')).toEqual([]);
	});
});
