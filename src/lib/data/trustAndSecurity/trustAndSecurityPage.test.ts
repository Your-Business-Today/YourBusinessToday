import { describe, expect, it } from 'vitest';
import { isPublicPage } from '$lib/data/publicPages';
import { trustAndSecurityPageFor, trustAndSecurityPath } from './trustAndSecurityPage';

const trustAndSecurityPage = trustAndSecurityPageFor(new Map(), []);

const sectionsTheStoryAsksFor = [
	'How we work',
	'Proof',
	'One record’s journey',
	'Where your data lives',
	'Who can get in',
	'AI, in plain words',
	'Who handles your data for us',
	'Sensitive staff records',
	'Connections to other systems',
	'If something goes wrong',
	'When you leave',
	'What we do not do yet',
	'Questions a careful director asks',
	'For security questionnaires'
];

describe('the trust and security page', () => {
	it('carries every section the story asks for, in order', () => {
		const headings = trustAndSecurityPage.sections.map((section) => section.heading);
		expect(headings).toEqual(sectionsTheStoryAsksFor);
	});

	it('is not public until its facts are confirmed', () => {
		expect(isPublicPage(trustAndSecurityPath)).toBe(false);
	});
});
