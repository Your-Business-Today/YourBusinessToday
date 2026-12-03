import { describe, expect, it } from 'vitest';
import { connectionPhrase, endPage, otherEnd } from './connectionDisplay';

const sam = { kind: 'person' as const, id: 'sam', name: 'Sam Rivers', clientId: null };
const riversBuild = { kind: 'organisation' as const, id: 'org-1', name: 'Rivers Build Ltd', clientId: 'lead-1' };
const federation = { kind: 'organisation' as const, id: 'org-2', name: 'FMB', clientId: null };

describe('a connection as a record reads it', () => {
	it('shows the other end, a lead found by its client id', () => {
		const connection = { from: sam, to: riversBuild, how: 'client_of' as const, since: null };
		expect(otherEnd(connection, 'sam')).toBe(riversBuild);
		expect(otherEnd(connection, 'lead-1')).toBe(sam);
	});

	it('opens a person or a lead, and nothing for an organisation on no register', () => {
		expect(endPage(sam)).toBe('/people/sam');
		expect(endPage(riversBuild)).toBe('/clients/lead-1');
		expect(endPage(federation)).toBeNull();
	});

	it('says how and since when', () => {
		expect(connectionPhrase({ from: sam, to: federation, how: 'worked_together', since: '2019-04' })).toBe('worked together since Apr 2019');
		expect(connectionPhrase({ from: sam, to: federation, how: 'same_body', since: null })).toBe('in the same body');
	});
});
