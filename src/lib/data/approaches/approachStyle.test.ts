import { describe, expect, it } from 'vitest';
import { approachStyleRefusal, redraftStyleRefusal } from './approachStyle';

const subject = 'Making Active Connect an AI-first contractor';

describe('how an approach must read', () => {
	it('keeps short clear sentences, hyphenated words included', () => {
		expect(approachStyleRefusal(subject, "Hi Mark,\n\nI'm Nigel from Your Business Today. We turn businesses into AI-first companies.")).toBeNull();
	});

	it('refuses ", and", dashes, James and long sentences', () => {
		expect(approachStyleRefusal(subject, 'You do forecourts, and EV chargers.')).toContain('", and"');
		expect(approachStyleRefusal(subject, 'You do forecourts – and chargers.')).toContain('dash');
		expect(approachStyleRefusal(subject, 'You do forecourts - and chargers.')).toContain('dash');
		expect(approachStyleRefusal(subject, "I'm James from Your Business Today.")).toContain('Nigel Reilly');
		expect(approachStyleRefusal(subject, `${'word '.repeat(30)}end.`)).toContain('over 25 words');
	});

	it('refuses a paragraph that opens with a label rather than a sentence', () => {
		const labelled = 'Hi Mark,\n\nEfficiency. An instruction comes in. Nobody types it twice.';
		expect(approachStyleRefusal(subject, labelled)).toContain('opens with a label');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nThe savings: software you can drop.')).toContain('opens with a label');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nAn AI-first business costs less. Often some software can go.')).toBeNull();
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nThanks.\n\nNigel Reilly')).toBeNull();
	});

	it('refuses a filler opening and a rough figure', () => {
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nThen there are the savings. Often some software can go.')).toContain('filler');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nThat is where the growth comes from.')).toContain('filler');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nWith around 26 people, the cost comes down.')).toContain('rough figure');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nAn AI-first business costs less to run. A team your size feels it.')).toBeNull();
	});

	it('refuses a close that offers to automate one thing first, without asking for a meeting instead', () => {
		const refusal = approachStyleRefusal(subject, 'Hi Mark,\n\nI will come back with what we would automate first.');
		expect(refusal).toContain('automate one thing first');
		expect(refusal).not.toContain('meeting');
	});

	it('refuses a count of our clients that reads as only two', () => {
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nThe two businesses we already run this way save more.')).toContain('only two clients');
	});

	it('refuses a guess and keeps a plain statement of what would change', () => {
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nMy guess is each job starts as a call.')).toContain('guesses');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nI imagine the paperwork takes time.')).toContain('guesses');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nA new job can be booked and priced from the first call.')).toBeNull();
	});

	it('refuses a congratulation, and tells no writer to describe the firm back to itself', () => {
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nCongratulations on the FEDESSA Innovation Award.')).toContain('congratulates');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nWell done on the new office.')).toContain('congratulates');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nMore sites to commission is work that has to scale.')).toBeNull();
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nMy guess is each job starts as a call.')).not.toContain('Firms like yours');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nFrom your website, you design substations.')).not.toContain('Firms like yours');
	});

	it('refuses an email that says where its research was read', () => {
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nFrom your website, you design substations.')).toContain('where it was read');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nI saw you won an award.')).toContain('where it was read');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nCompanies House shows two directors.')).toContain('where it was read');
		expect(approachStyleRefusal(subject, 'Hi Mark,\n\nYour site teams run on paper.')).toBeNull();
	});

	it('refuses a close that asks to come over or meet, and keeps one inviting a reply', () => {
		expect(approachStyleRefusal(subject, 'Could I come over to West Molesey next week?')).toContain('visit or meet');
		expect(approachStyleRefusal(subject, 'I would like to meet you to discuss it.')).toContain('visit or meet');
		expect(approachStyleRefusal(subject, 'Could I come to The Crescent?')).toContain('visit or meet');
		expect(approachStyleRefusal(subject, 'If that interests you, just reply to this email.')).toBeNull();
	});

	it('lets a rewrite the person asked for offer a day or a meeting, keeping every other rule', () => {
		expect(redraftStyleRefusal(subject, 'Could I come over to West Molesey next Friday?')).toBeNull();
		expect(redraftStyleRefusal(subject, 'I would like to meet you next week.')).toBeNull();
		expect(redraftStyleRefusal(subject, 'You do forecourts, and EV chargers.')).toContain('", and"');
		expect(redraftStyleRefusal(subject, 'Congratulations on the award.')).toContain('congratulates');
	});

	it('refuses "next week" only where it asks to meet, never in a tip about the firm\'s own week', () => {
		expect(approachStyleRefusal(subject, 'Could we speak next week?')).toContain('visit or meet');
		expect(approachStyleRefusal(subject, 'I am free for a call next week.')).toContain('visit or meet');
		expect(approachStyleRefusal(subject, 'A quote sent today is chased by itself next week.')).toBeNull();
	});
});
