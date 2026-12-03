import { describe, expect, it } from 'vitest';
import { validateHandConnection } from './validateHandConnection';

const personId = '11111111-1111-4111-8111-111111111111';
const otherPersonId = '22222222-2222-4222-8222-222222222222';

describe('a connection typed in by hand', () => {
	it('keeps who they know by name, how and since when', () => {
		expect(validateHandConnection({ personId, otherName: ' Sam Lee ', how: 'worked_together', since: '2019' })).toEqual({
			personId,
			other: { name: 'Sam Lee' },
			how: 'worked_together',
			since: '2019'
		});
	});

	it('keeps who they know by their record', () => {
		expect(validateHandConnection({ personId, otherPersonId, how: 'mutual_contact' })).toMatchObject({ other: { personId: otherPersonId }, since: null });
	});

	it('refuses an unknown how, a since that is not a month or year, or a person to themselves', () => {
		expect(validateHandConnection({ personId, otherName: 'Sam', how: 'friends' })).toContain('how is one of');
		expect(validateHandConnection({ personId, otherName: 'Sam', how: 'recommended', since: 'last year' })).toContain('since is a month');
		expect(validateHandConnection({ personId, otherPersonId: personId, how: 'recommended' })).toContain('themselves');
	});
});
