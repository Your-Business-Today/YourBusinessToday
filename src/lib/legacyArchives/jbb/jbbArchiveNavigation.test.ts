import { describe, expect, it } from 'vitest';
import { archiveNavigationFor, projectIdInPortalPath } from './jbbArchiveNavigation';

const labelsIn = (pathname: string, folderLabel: string) =>
	archiveNavigationFor(pathname)
		.find(({ label }) => label === folderLabel)
		?.links.map(({ label }) => label);

describe("the archive's side bar", () => {
	it('offers Projects and the company rows before a project is picked', () => {
		expect(labelsIn('/archive/jbb', 'Project')).toEqual(['Projects', 'Site Photos', 'Site notes']);
		expect(labelsIn('/archive/jbb', 'Internal')).toContain('Directory');
	});

	it('points every project row at the project being read', () => {
		const projectFolder = archiveNavigationFor('/archive/jbb/projects/41/requests')[0];
		const rfis = projectFolder.links.find(({ label }) => label === 'RFIs');
		expect(rfis).toEqual({ label: 'RFIs', href: '/archive/jbb/projects/41/requests', isCurrent: true });
	});

	it('marks the row whose page, or a page beneath it, is being read', () => {
		const projectFolder = archiveNavigationFor('/archive/jbb/projects/41/variations/9')[0];
		const current = projectFolder.links.filter(({ isCurrent }) => isCurrent).map(({ label }) => label);
		expect(current).toEqual(['Variation Orders']);
	});

	it('draws none of the screens that only ran the site', () => {
		const labels = archiveNavigationFor('/archive/jbb/projects/41').flatMap(({ links }) => links.map(({ label }) => label));
		expect(labels).not.toContain('Control Centre');
		expect(labels).not.toContain('Users');
		expect(labels).not.toContain('Xero Transactions');
	});
});

describe('the project a page is about', () => {
	it.each([
		['/projects/41/boq', '41'],
		['/projects/41', '41'],
		['/projects', null],
		['/directory/7', null]
	])('%s is about project %s', (portalPath, projectId) => {
		expect(projectIdInPortalPath(portalPath)).toBe(projectId);
	});
});
