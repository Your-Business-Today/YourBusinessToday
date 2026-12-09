import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BrandPlacementLimits } from '$lib/brand/files/brandPlacement';
import { documentFileTypes } from '$lib/projectDocuments/documentLimits';

const statements = readFileSync('migrations/0335_brand_files.sql', 'utf8').replace(/--.*$/gm, '');
const quotedList = documentFileTypes.map((type) => `'${type}'`).join(', ');

describe('the brand files migration', () => {
	it('only adds columns and widens checks, taking nothing away', () => {
		expect(statements).not.toMatch(/drop table|drop column|rename |delete from|truncate/);
		expect(statements).toContain('add column if not exists brand_slot text');
	});

	it('lets documents and their versions be every type the app checks, and the bucket take them', () => {
		expect(statements.split(`mime_type in (${quotedList})`)).toHaveLength(3);
		expect(statements).toContain(`array[${quotedList}]`);
	});

	it('holds a slot key and a picture size to the limits the app checks', () => {
		expect(statements).toContain(`'^[a-z0-9-]{1,${BrandPlacementLimits.longestSlotKey}}$'`);
		expect(statements).toContain(`width_pixels between 1 and ${BrandPlacementLimits.largestSide}`);
	});
});
