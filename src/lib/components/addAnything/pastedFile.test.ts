import { describe, expect, it } from 'vitest';
import { fileCarriedBy } from './pastedFile';

function carrying(files: File[]): DataTransfer {
	return { files } as unknown as DataTransfer;
}

describe('a screenshot pasted or dropped into Add anything', () => {
	it('names a picture the clipboard left unnamed for what it is', () => {
		const file = fileCarriedBy(carrying([new File(['x'], 'image.png', { type: 'image/png' })]));
		expect(file?.name).toBe('pasted-screenshot.png');
	});

	it('keeps a dropped file’s own name', () => {
		expect(fileCarriedBy(carrying([new File(['x'], 'x-profile.jpg', { type: 'image/jpeg' })]))?.name).toBe('x-profile.jpg');
	});

	it('leaves anything that is not a picture or a PDF, and plain pasted text', () => {
		expect(fileCarriedBy(carrying([new File(['x'], 'notes.txt', { type: 'text/plain' })]))).toBeNull();
		expect(fileCarriedBy(carrying([]))).toBeNull();
		expect(fileCarriedBy(null)).toBeNull();
	});
});
