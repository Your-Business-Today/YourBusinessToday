import { describe, expect, it } from 'vitest';
import { fewestFindingsIn, paragraphsOf, paragraphsWithFindings, readParagraphFindings } from './paragraphFindings';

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

	it('refuses an email shaped by fewer than two findings, without asking it to show that we looked', () => {
		const refusal = readParagraphFindings(body, ['none', 'what_they_do', 'what_they_do', 'none']);
		expect(refusal).toContain('1 of the firm\'s findings shaped the email; at least 2 must');
		expect(refusal).not.toContain('we looked');
	});

	it('keeps an email shaped by one finding in a marked test round, and never one shaped by none', () => {
		const oneFinding = ['none', 'in_the_news', 'none', 'none'];
		expect(readParagraphFindings(body, oneFinding, fewestFindingsIn({ round: 5, version: 'SORRY' }))).toEqual(oneFinding);
		expect(readParagraphFindings(body, oneFinding, fewestFindingsIn({ round: null, version: 'SORRY' }))).toContain('at least 2 must');
		expect(readParagraphFindings(body, ['none', 'none', 'none', 'none'], fewestFindingsIn({ round: 5, version: null }))).toContain('at least 1 must');
	});

	it('shows an older draft with no findings as none', () => {
		expect(paragraphsWithFindings('One\n\nTwo', null).map((each) => each.finding)).toEqual(['none', 'none']);
	});
});
