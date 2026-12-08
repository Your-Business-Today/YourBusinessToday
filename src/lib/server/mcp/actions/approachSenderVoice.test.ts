import { describe, expect, it } from 'vitest';
import { draftProspectApproachGuidance } from './approachGuidance';
import { savePersonApproachGuidance } from './personApproachGuidance';

describe('who an approach is written as', () => {
	it('has every approach written and signed by Nigel, who takes the meeting', () => {
		expect(draftProspectApproachGuidance).toContain('Sign it "Nigel Reilly"');
		expect(draftProspectApproachGuidance).toContain("I'm Nigel from Your Business Today");
		expect(draftProspectApproachGuidance).not.toContain("I'm James");
		expect(savePersonApproachGuidance).toContain('signed off as Nigel Reilly');
		expect(savePersonApproachGuidance).not.toContain('James Beadle');
	});
});

function patternEmail(): string {
	const [, pattern] = draftProspectApproachGuidance.split('never its sentences: "');
	const [email] = pattern.split('"');
	return email;
}

describe('the pattern every approach is written to', () => {
	it('reads as an approach must: short sentences, no ", and", no dash, no James', async () => {
		const { approachStyleRefusal } = await import('$lib/data/approaches/approachStyle');
		expect(approachStyleRefusal('Making Glenmore House an AI-first venue', patternEmail())).toBeNull();
		expect(draftProspectApproachGuidance).toContain('inferred from what they publish');
		expect(draftProspectApproachGuidance).not.toContain('My guess is');
		expect(draftProspectApproachGuidance).not.toContain('"From your website it looks like"');
		expect(draftProspectApproachGuidance).toContain('Never list its flagship projects');
		expect(draftProspectApproachGuidance).toContain('We already do this for a number of UK businesses.');
		expect(draftProspectApproachGuidance).toContain('Name the firm everywhere by the name it trades under');
		expect(draftProspectApproachGuidance).toContain('whether we partner together to take Glenmore House AI-first');
	});

	it('says what would change at the firm, never what the firm is, how it works today or what it has won', () => {
		const email = patternEmail();
		expect(email).toContain('A wedding enquiry can be checked against the diary, priced and answered straight away.');
		expect(email).not.toMatch(/hosts weddings|like yours|usually|tends to mean|by hand|congratulat/i);
		expect(email.match(/Glenmore House/g)).toHaveLength(3);
		expect(draftProspectApproachGuidance).toContain('Never congratulate.');
		expect(draftProspectApproachGuidance).toContain('it is never recited');
		expect(draftProspectApproachGuidance).not.toContain('Show you understand the firm');
		expect(savePersonApproachGuidance).toContain('Never congratulate.');
	});

	it('keeps what we believe general and says only its consequences in the firm\'s trade', () => {
		const email = patternEmail();
		expect(email).toContain('Every business is now in a race to become AI-first.');
		expect(email).toContain('For a venue that means');
		expect(email).not.toContain('I would like that to be');
		expect(draftProspectApproachGuidance).not.toContain('never left general');
	});

	it('makes the case in three prose paragraphs: the race, the savings, the growth', () => {
		expect(draftProspectApproachGuidance).toContain('the race, the savings, the growth');
		expect(draftProspectApproachGuidance).not.toContain('take away. Efficiency.');
		expect(draftProspectApproachGuidance).toContain('We are based in south London.');
		expect(draftProspectApproachGuidance).not.toContain('down the road in Sutton');
	});
});
