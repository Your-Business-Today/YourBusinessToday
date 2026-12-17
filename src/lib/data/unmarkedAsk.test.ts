import { describe, expect, it } from 'vitest';
import { peopleAskedWithoutWaiting, unmarkedAskWarning } from './unmarkedAsk';

const james = { id: 'james', name: 'James Beadle', email: 'james@example.com' };
const jeremy = { id: 'jeremy', name: 'Jeremy Ferendinos', email: 'jeremy@example.com' };
const nigel = { id: 'nigel', name: 'Nigel Reilly', email: 'nigel@example.com' };
const people = [james, jeremy, nigel];

describe('a question that names someone but does not wait on them', () => {
	const cases = [
		{ seen: 'two people named at the opening', body: 'Nigel, James, my sign-off: yes. Can you start?', waitingOnId: null, expected: [james, nigel] },
		{ seen: 'a name in the middle', body: 'The terms are done. Should Nigel sign them first?', waitingOnId: null, expected: [nigel] },
		{ seen: 'waiting on one of the two named', body: 'Nigel and James, can you both agree this?', waitingOnId: 'nigel', expected: [james] },
		{ seen: 'a full name', body: 'Is Nigel Reilly happy with this?', waitingOnId: null, expected: [nigel] }
	];
	it.each(cases)('flags $seen', ({ body, waitingOnId, expected }) => {
		expect(peopleAskedWithoutWaiting(body, { people, writerId: jeremy.id, waitingOnId })).toEqual(expected);
	});

	it('flags nobody when it asks nothing, names only the writer, waits on the one named, or names nobody', () => {
		const writer = { people, writerId: jeremy.id };
		expect(peopleAskedWithoutWaiting('James, the fix is merged.', { ...writer, waitingOnId: null })).toEqual([]);
		expect(peopleAskedWithoutWaiting('Shall I, Jeremy, carry on?', { ...writer, waitingOnId: null })).toEqual([]);
		expect(peopleAskedWithoutWaiting('James, can you check?', { ...writer, waitingOnId: james.id })).toEqual([]);
		expect(peopleAskedWithoutWaiting('Anything else to add?', { ...writer, waitingOnId: null })).toEqual([]);
		expect(peopleAskedWithoutWaiting('Is the jameson file in?', { ...writer, waitingOnId: null })).toEqual([]);
	});

	it('warns the poster by name, and says nothing when nobody is flagged', () => {
		expect(unmarkedAskWarning([james, nigel])).toContain('James Beadle and Nigel Reilly');
		expect(unmarkedAskWarning([])).toBe('');
	});
});
