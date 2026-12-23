import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { approachPictureLimits, isPictureFileName, pictureRefusals, pictureTypes, readPictureWording } from './approachPicture';
import { paragraphsBeforePicture } from './picturePlace';

const ourPage = 'https://yourbusiness.today/what-we-have-built';
const migration = readFileSync('migrations/0514_approach_pictures.sql', 'utf8');

describe('the picture an approach email can carry', () => {
	it('keeps its words and a link to a page of ours', () => {
		expect(readPictureWording(' A job board ', ` ${ourPage} `)).toEqual({ words: 'A job board', link: ourPage });
	});

	it.each([
		'https://example.com/page',
		'https://yourbusiness.today.example.com/page',
		'https://yourbusiness.today@example.com/page',
		'https://someone@yourbusiness.today/page',
		'http://yourbusiness.today/page',
		'https://portal.yourbusiness.today/page',
		'yourbusiness.today/page',
		`${ourPage}/${'a'.repeat(approachPictureLimits.longestLink)}`,
		''
	])('refuses a link that is not a page on our own site: %s', (link) => {
		expect(readPictureWording('A job board', link)).toBe(pictureRefusals.link);
	});

	it.each(['', '  ', 'a'.repeat(approachPictureLimits.longestWords + 1)])('refuses words that are missing or too long', (words) => {
		expect(readPictureWording(words, ourPage)).toBe(pictureRefusals.words);
	});

	it.each([
		['6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f.png', true],
		['6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f.svg', false],
		['../6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f.png', false]
	])('knows a stored picture by its name: %s', (file, isOne) => {
		expect(isPictureFileName(file)).toBe(isOne);
	});

	it('is held by the migration to the limits the doors check', () => {
		const { largestBytes, narrowest, widest, longestWords, longestLink } = approachPictureLimits;
		expect(migration).toContain(`picture_width between ${narrowest} and ${widest}`);
		expect(migration).toContain(`char_length(picture_words) between 1 and ${longestWords}`);
		expect(migration).toContain(`char_length(picture_link) <= ${longestLink}`);
		expect(migration).toContain(`false, ${largestBytes}, array[${pictureTypes.map((type) => `'${type}'`).join(', ')}]`);
	});
});

describe('where the picture sits', () => {
	it.each([
		['Hello,\n\nWe built this.\n\nNigel Reilly\nYour Business Today', 2],
		['Hello,\n\nWe built this.', 2],
		['Nigel Reilly', 1]
	])('comes above the sign-off, or last when there is none', (body, before) => {
		expect(paragraphsBeforePicture(body)).toBe(before);
	});
});
