import { describe, expect, it } from 'vitest';
import { currentProjectPage, projectPageLinks, projectPages } from './projectPages';
import { withLegacyDataPage } from './legacyDataPage';

const harbour = 'harbour-site';

describe('the Legacy data tab', () => {
	it('is shown only on a project that keeps a legacy archive', () => {
		const links = projectPageLinks(harbour, false, true);
		expect(withLegacyDataPage(links, harbour, false)).toEqual(links);
		const withArchive = withLegacyDataPage(links, harbour, true);
		expect(withArchive.at(-1)).toEqual({ key: projectPages.legacyData, label: 'Legacy data', href: '/projects/harbour-site/legacy-data' });
	});

	it('holds a table and a row of the archive under it', () => {
		const address = new URL('https://portal.example/projects/harbour-site/legacy-data/one/2');
		expect(currentProjectPage(harbour, address)).toBe(projectPages.legacyData);
	});
});
