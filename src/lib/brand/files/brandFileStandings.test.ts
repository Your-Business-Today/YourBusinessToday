import { describe, expect, it } from 'vitest';
import { brandFileStandingsOf, otherDocumentsOf } from './brandFileStandings';
import type { BrandFile } from './brandFile';

function brandFile(id: string, brandSlot: string | null, recordedAt: string): BrandFile {
	return {
		id, brandSlot, recordedAt, widthPixels: null, heightPixels: null,
		owner: { kind: 'project', id: 'harbour' }, versionNumber: 1, status: 'approved', flow: 'output', title: id, summary: '',
		section: 'Brand', position: 0, filename: `${id}.png`, mimeType: 'image/png', byteCount: 1, isWritten: false, storagePath: id, addedBy: null
	};
}

describe('brandFileStandingsOf', () => {
	it('keeps the newest own file for a slot, falls back to the company’s, and says what is missing', () => {
		const own = [brandFile('old-header', 'x-header', '2026-12-01'), brandFile('new-header', 'x-header', '2026-12-09')];
		const company = [brandFile('company-header', 'x-header', '2026-11-01'), brandFile('company-logo', 'logo', '2026-11-01')];
		const { slots } = brandFileStandingsOf(own, company);
		const header = slots.find(({ slot }) => slot.key === 'x-header');
		const logo = slots.find(({ slot }) => slot.key === 'logo');
		const favicon = slots.find(({ slot }) => slot.key === 'favicon');
		expect(header?.own?.id).toBe('new-header');
		expect(logo?.own).toBeNull();
		expect(logo?.fallback?.id).toBe('company-logo');
		expect(favicon?.own ?? favicon?.fallback ?? null).toBeNull();
	});

	it('lists documents in no slot, or the other slot, as other brand documents', () => {
		const files = [brandFile('guide', 'other-brand-document', '2026-12-01'), brandFile('loose', null, '2026-12-01'), brandFile('logo', 'logo', '2026-12-01')];
		expect(brandFileStandingsOf(files, []).otherDocuments.map(({ id }) => id)).toEqual(['guide', 'loose']);
		expect(otherDocumentsOf(files).map(({ id }) => id)).toEqual(['guide', 'loose']);
	});
});
