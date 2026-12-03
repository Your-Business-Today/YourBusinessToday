import { describe, expect, it } from 'vitest';
import { contextLimits, contextRefusals, readAddedText, refusalForFile } from './contextRules';

describe('what is typed into the Add anything box', () => {
	it('keeps a lone web address as a link, never fetched', () => {
		expect(readAddedText(' https://www.linkedin.com/in/someone ')).toEqual({ kind: 'link', body: 'https://www.linkedin.com/in/someone' });
	});

	it('keeps anything else as a note, links and all', () => {
		expect(readAddedText('Met Sam at the expo, see https://example.com')).toMatchObject({ kind: 'note' });
	});

	it('refuses an empty box or an overlong note rather than cutting it', () => {
		expect(readAddedText('   ')).toBe(contextRefusals.empty);
		expect(readAddedText('a'.repeat(contextLimits.longestBody + 1))).toBe(contextRefusals.tooLong);
	});
});

describe('a file dropped in the box', () => {
	it('keeps pictures and PDFs within the size limit', () => {
		expect(refusalForFile({ filename: 'profile.png', mimeType: 'image/png', byteCount: 2000 })).toBeNull();
	});

	it('refuses another kind of file, or one too large', () => {
		expect(refusalForFile({ filename: 'notes.docx', mimeType: 'application/msword', byteCount: 2000 })).toBe(contextRefusals.fileType);
		expect(refusalForFile({ filename: 'big.png', mimeType: 'image/png', byteCount: contextLimits.largestByteCount + 1 })).toBe(contextRefusals.fileSize);
	});
});
