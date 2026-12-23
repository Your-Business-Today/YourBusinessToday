import { describe, expect, it } from 'vitest';
import { approachPictureLimits, pictureRefusals } from '$lib/data/approaches/approachPicture';
import { readPicture } from './pictureFiles';

const goodWidth = 600;

function bigEndian(value: number): number[] {
	return [value >> 8, value & 0xff];
}

function png(width: number): Uint8Array {
	return new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, ...bigEndian(width), 0, 0, 1, 0]);
}

function gif(width: number): Uint8Array {
	return new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, ...bigEndian(width).reverse(), 1, 0]);
}

function jpeg(width: number): Uint8Array {
	const application = [0xff, 0xe0, 0, 4, 0, 0];
	const frame = [0xff, 0xc2, 0, 11, 8, 0, 100, ...bigEndian(width), 1, 0];
	return new Uint8Array([0xff, 0xd8, ...application, ...frame]);
}

describe('reading a picture for an approach email from its own bytes', () => {
	it.each([
		['image/png', png],
		['image/gif', gif],
		['image/jpeg', jpeg]
	])('tells a %s and how wide it was made', (type, made) => {
		expect(readPicture(made(goodWidth))).toEqual({ type, width: goodWidth });
	});

	it.each([approachPictureLimits.narrowest - 1, approachPictureLimits.widest + 1])('refuses one %i pixels wide', (width) => {
		expect(readPicture(png(width))).toBe(pictureRefusals.width);
	});

	it('refuses a file that is no picture, or a picture cut short, whatever it is called', () => {
		expect(readPicture(new TextEncoder().encode('<svg onload="alert(1)"/>'))).toBe(pictureRefusals.type);
		expect(readPicture(jpeg(goodWidth).slice(0, 10))).toBe(pictureRefusals.type);
	});

	it('refuses one too heavy for an email', () => {
		expect(readPicture(new Uint8Array(approachPictureLimits.largestBytes + 1))).toBe(pictureRefusals.tooLarge);
	});
});
