import { describe, expect, it } from 'vitest';
import { paragraphsOf, paragraphsWithFindings, readParagraphFindings } from './paragraphFindings';

const body = 'Hi Faye,\n\nYou run weddings and the carvery.\n\n  \n\nForty staff and cash to spare.\n\nJames';

describe('paragraph findings', () => {
	it('reads the paragraphs between blank lines', () => {
		expect(paragraphsOf(body)).toEqual(['Hi Faye,', 'You run weddings and the carvery.', 'Forty staff and cash to spare.', 'James']);
	});

	it('keeps one finding for each paragraph', () => {
		expect(readParagraphFindings(body, ['none', 'what_they_do', 'the_numbers', 'none'])).toEqual(['none', 'what_they_do', 'the_numbers', 'none']);
	});

	it('refuses a count that does not match the paragraphs', () => {
		expect(readParagraphFindings(body, ['none', 'what_they_do'])).toContain('the body has 4');
	});

	it('refuses a name that is not a finding', () => {
		expect(readParagraphFindings(body, ['none', 'rumour', 'the_numbers', 'none'])).toContain('"rumour" is not a finding');
	});

	it('refuses an email that uses fewer than two findings', () => {
		expect(readParagraphFindings(body, ['none', 'what_they_do', 'what_they_do', 'none'])).toContain('uses 1 of');
	});

	it('shows an older draft with no findings as none', () => {
		expect(paragraphsWithFindings('One\n\nTwo', null).map((each) => each.finding)).toEqual(['none', 'none']);
	});
});
