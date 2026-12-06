import { describe, expect, it } from 'vitest';
import { isOpenBeforeAcceptingTerms } from './pathsOpenBeforeAcceptance';

describe('isOpenBeforeAcceptingTerms', () => {
	it('opens the terms, the skills they link to, the privacy statement and signing in and out', () => {
		for (const path of [
			'/terms',
			'/terms/accept',
			'/terms/skills',
			'/privacy',
			'/account',
			'/account/sign-in',
			'/account/set-password',
			'/auth/confirm',
			'/api/mcp',
			'/api/mcp/organisations/6f1c2d3e-0000-4000-8000-000000000001'
		]) {
			expect(isOpenBeforeAcceptingTerms(path)).toBe(true);
		}
	});

	it('opens the public site, so the home page and its neighbours are never held behind the terms', () => {
		for (const path of ['/', '/about', '/contact', '/what-we-do', '/case-study', '/case-studies', '/demo/abc', '/newsletter']) {
			expect(isOpenBeforeAcceptingTerms(path)).toBe(true);
		}
	});

	it('closes every page that uses the site', () => {
		for (const path of ['/projects', '/organisations', '/oauth/authorize', '/upload/abc', '/admin', '/aboutus']) {
			expect(isOpenBeforeAcceptingTerms(path)).toBe(false);
		}
	});
});
