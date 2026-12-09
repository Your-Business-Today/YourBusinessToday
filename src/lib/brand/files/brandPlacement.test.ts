import { describe, expect, it } from 'vitest';
import { brandFileSlots, otherBrandDocumentKey } from './brandFileSlots';
import { validateBrandPlacement } from './brandPlacement';

const megabyte = 1024 * 1024;
const header = { filename: 'x-header.png', mimeType: 'image/png', byteCount: megabyte };

describe('validateBrandPlacement', () => {
	it('names no brand file when no slot is given', () => {
		expect(validateBrandPlacement({}, header)).toBeNull();
	});

	it('keeps a header made at its size, or larger in the same shape', () => {
		expect(validateBrandPlacement({ brandSlot: 'x-header', widthPixels: 1500, heightPixels: 500 }, header)).toEqual({ slotKey: 'x-header', widthPixels: 1500, heightPixels: 500 });
		expect(validateBrandPlacement({ brandSlot: 'x-header', widthPixels: 3000, heightPixels: 1000 }, header)).toEqual({ slotKey: 'x-header', widthPixels: 3000, heightPixels: 1000 });
	});

	it('refuses a picture smaller than its slot, of another shape, or with no size given', () => {
		expect(validateBrandPlacement({ brandSlot: 'x-header', widthPixels: 1200, heightPixels: 400 }, header)).toContain('smaller than that');
		expect(validateBrandPlacement({ brandSlot: 'x-header', widthPixels: 1500, heightPixels: 1500 }, header)).toContain('another shape');
		expect(validateBrandPlacement({ brandSlot: 'x-header' }, header)).toContain('widthPixels and heightPixels');
	});

	it('refuses a type or a weight the platform does not take', () => {
		const pdf = { ...header, mimeType: 'application/pdf' };
		expect(validateBrandPlacement({ brandSlot: 'x-header', widthPixels: 1500, heightPixels: 500 }, pdf)).toContain('must be');
		const heavy = { ...header, byteCount: 6 * megabyte };
		expect(validateBrandPlacement({ brandSlot: 'x-header', widthPixels: 1500, heightPixels: 500 }, heavy)).toContain('at most 5 MB');
	});

	it('takes a brand sheet, a kit and any other document without a size', () => {
		const sheet = { filename: 'brand.pdf', mimeType: 'application/pdf', byteCount: megabyte };
		expect(validateBrandPlacement({ brandSlot: 'brand-sheet' }, sheet)).toEqual({ slotKey: 'brand-sheet', widthPixels: null, heightPixels: null });
		const kit = { filename: 'kit.zip', mimeType: 'application/zip', byteCount: megabyte };
		expect(validateBrandPlacement({ brandSlot: 'social-kit' }, kit)).toEqual({ slotKey: 'social-kit', widthPixels: null, heightPixels: null });
		const guide = { filename: 'voice.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', byteCount: megabyte };
		expect(validateBrandPlacement({ brandSlot: otherBrandDocumentKey }, guide)).toEqual({ slotKey: otherBrandDocumentKey, widthPixels: null, heightPixels: null });
	});

	it('refuses a slot it does not know', () => {
		expect(validateBrandPlacement({ brandSlot: 'myspace-header' }, header)).toContain('brandSlot is one of');
	});

	it('keys every slot once, in the shape the column holds', () => {
		const keys = brandFileSlots.map(({ key }) => key);
		expect(new Set(keys).size).toBe(keys.length);
		for (const key of keys) expect(key).toMatch(/^[a-z0-9-]{1,60}$/);
	});
});
