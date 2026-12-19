import { describe, expect, it } from 'vitest';
import { emailWords, htmlAsText } from './htmlAsText';

describe('reading an HTML email as text', () => {
	it('takes the tags out and keeps each paragraph and line apart', () => {
		const html = '<html><head><style>p{color:red}</style></head><body><p>Hello Sam,</p><p>Invoice 12 is<br>attached &amp; due.</p></body></html>';
		expect(htmlAsText(html)).toBe('Hello Sam,\nInvoice 12 is\nattached & due.');
	});

	it('drops scripts and decodes numbered characters', () => {
		expect(htmlAsText('<div>Price &#163;40</div><script>alert(1)</script>')).toBe('Price £40');
	});
});

describe('the words an email is kept with', () => {
	it('keeps the plain text when there is some, and reads the HTML when there is none', () => {
		expect(emailWords('Plain words', '<p>HTML words</p>')).toBe('Plain words');
		expect(emailWords('  ', '<p>HTML words</p>')).toBe('HTML words');
	});
});
