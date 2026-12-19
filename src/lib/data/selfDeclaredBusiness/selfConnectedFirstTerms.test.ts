import { describe, expect, it } from 'vitest';
import { firstTermsSections } from '$lib/data/leadFirstTerms/firstTermsSections';
import { selfConnectedFirstTermsSections } from './selfConnectedFirstTerms';

const headingsOf = (sections: { heading: string }[]) => sections.map(({ heading }) => heading);

const deletedBeforeAcceptance = 'what we kept about you before you accepted';

const wordingOf = (sections: { heading: string; paragraphs: string[] }[], heading: string) =>
	sections.find((section) => section.heading === heading)?.paragraphs.join(' ');

describe('the first terms of a business that connects by itself', () => {
	it("keep the lead's points in the lead's order, with what stopping means in place of not going ahead", () => {
		const leadHeadings = headingsOf(firstTermsSections).map((heading) => (heading === 'If you do not go ahead' ? 'If you stop' : heading));
		expect(headingsOf(selfConnectedFirstTermsSections)).toEqual(leadHeadings);
	});

	it('say the company named was not checked, and that the login reaches only its brain, domain and workflow map', () => {
		const whatWeRead = selfConnectedFirstTermsSections.find(({ heading }) => heading === 'What we read');
		expect(whatWeRead?.paragraphs.join(' ')).toContain('we have not checked it');
		expect(whatWeRead?.paragraphs.join(' ')).toContain('Business Brain, domain and workflow map');
	});

	it('delete what was kept before acceptance on a No, as Jeremy settled for version 1.2', () => {
		expect(wordingOf(firstTermsSections, 'If you do not go ahead')).toContain(deletedBeforeAcceptance);
		expect(wordingOf(selfConnectedFirstTermsSections, 'If you stop')).toContain(deletedBeforeAcceptance);
	});
});
