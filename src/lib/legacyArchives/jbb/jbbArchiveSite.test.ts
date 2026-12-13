import { describe, expect, it } from 'vitest';
import { archiveHref, archivePageInsteadOf, isArchivePath, jbbArchiveSite, portalPathOf } from './jbbArchiveSite';

const archiveAddress = (path: string) => new URL(`${jbbArchiveSite.origin}${path}`);

describe('the archive answers at its own address', () => {
	it.each([
		['/', '/archive/jbb'],
		['/projects/41/requests', '/archive/jbb/projects/41/requests'],
		['/finance/payment-certificates?project=2', '/archive/jbb/finance/payment-certificates?project=2']
	])('sends %s to the archive page %s', (asked, archivePage) => {
		expect(archivePageInsteadOf(archiveAddress(asked))).toBe(archivePage);
	});

	it.each(['/archive/jbb', '/archive/jbb/projects', '/account/sign-in', '/auth/callback', '/terms/accept', '/contact'])(
		'leaves %s as the site serves it',
		(asked) => {
			expect(archivePageInsteadOf(archiveAddress(asked))).toBeNull();
		}
	);

	it('leaves every other address alone', () => {
		expect(archivePageInsteadOf(new URL('https://portal.yourbusiness.today/projects'))).toBeNull();
	});
});

describe('an archive path', () => {
	it.each([
		['/archive/jbb/projects?sort=name', true],
		['/archive', true],
		['/archived', false],
		['/projects', false]
	])('%s is an archive path: %s', (path, isArchive) => {
		expect(isArchivePath(path)).toBe(isArchive);
	});

	it('is never a missing destination', () => {
		expect(isArchivePath(null)).toBe(false);
	});

	it('keeps the old portal path both ways', () => {
		expect(portalPathOf(archiveHref('/projects/41/boq'))).toBe('/projects/41/boq');
		expect(portalPathOf(jbbArchiveSite.homePath)).toBe('/');
	});
});
