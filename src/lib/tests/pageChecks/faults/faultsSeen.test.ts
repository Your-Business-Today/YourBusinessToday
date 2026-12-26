import { describe, expect, it } from 'vitest';
import { faultsSeen } from './faultsSeen';
import { pageSeen, textOnLines, textSeen, visitAgreeing } from './madeUpPageAsSeen';

const nothingAgreed = visitAgreeing({});

describe('the faults a person would see at a glance', () => {
	it('finds none on a page that stands', () => {
		expect(faultsSeen(pageSeen({}), nothingAgreed)).toEqual([]);
	});

	it('names a page that scrolls sideways, words cut off and words on top of each other', () => {
		const cutOff = { ...textSeen('Brought in by Sam C', 40), isCutOff: true };
		const seen = pageSeen({ widthOfContent: 430, texts: [textSeen('Leads', 0), textSeen('Add a lead', 8), cutOff] });
		expect(faultsSeen(seen, nothingAgreed)).toEqual([
			'The page is 430 wide on a screen 390 wide, so it scrolls sideways.',
			'"Brought in by Sam C" is cut off, with nothing to say there is more.',
			'"Leads" and "Add a lead" are drawn on top of each other.'
		]);
	});

	it('lets words that stay put pass over the page, and lines that only touch', () => {
		const pinned = { ...textSeen('Menu', 0), isPinned: true };
		expect(faultsSeen(pageSeen({ texts: [pinned, textSeen('Leads', 0), textSeen('Next line', 18)] }), nothingAgreed)).toEqual([]);
	});

	it('names words squeezed into a column one word wide, and lets a narrow cell wrap a few lines', () => {
		const summary = '1 ready to send · 0 waiting after a reply';
		const squeezed = textOnLines(summary, 9);
		const wrapped = textOnLines('Lintel size over the kitchen opening', 5);
		expect(faultsSeen(pageSeen({ texts: [squeezed] }), nothingAgreed)).toEqual([`"${summary}" is squeezed into a column of 9 lines, about one word to a line.`]);
		expect(faultsSeen(pageSeen({ texts: [wrapped] }), nothingAgreed)).toEqual([]);
	});

	it('names a number with no label, a row with nothing to do and a control with no name', () => {
		const seen = pageSeen({
			figures: [{ figure: '12', label: 'Leads' }, { figure: '£400', label: '' }],
			rows: [{ words: 'Alder & Finch', actions: ['Open'] }, { words: 'Castle Street', actions: [] }],
			controls: [{ kind: 'button', name: '', markup: '<button>' }, { kind: 'link', name: 'Leads', markup: '<a>' }]
		});
		expect(faultsSeen(seen, nothingAgreed)).toEqual([
			'The number £400 has no label to say what it counts.',
			'The row "Castle Street" gives a person nothing to do with it.',
			'A button has no name to say what it does: <button>'
		]);
	});

	it('asks nothing of a row where it was agreed the rows are only read', () => {
		const seen = pageSeen({ rows: [{ words: 'Sales 400', actions: [] }] });
		expect(faultsSeen(seen, visitAgreeing({ rowsAreOnlyRead: 'A report of figures.' }))).toEqual([]);
	});

	it('holds the page to what was agreed it shows and offers', () => {
		const visit = visitAgreeing({ mustShow: ['Leads', 'Follow-ups due'], mustOffer: ['Add as a lead'] });
		expect(faultsSeen(pageSeen({}), visit)).toEqual([
			'It was agreed the page shows "Follow-ups due", and it does not.',
			'It was agreed the page offers "Add as a lead", and nothing a person can press goes by that name.'
		]);
	});
});
