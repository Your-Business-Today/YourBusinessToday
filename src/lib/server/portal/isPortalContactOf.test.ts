import { describe, expect, it, vi } from 'vitest';
import { isPortalContactOf } from './isPortalContactOf';

const fernhill = { id: '6f1c2d3e-0000-4000-8000-0000000000f1', clientId: 'fernhill-client' };
const contactsByAccount = new Map([['priya', [{ clientId: fernhill.clientId }]]]);

vi.mock('$lib/server/clients/getContactsForClient', () => ({
	getContactsForAccount: async (_: unknown, accountId: string) => contactsByAccount.get(accountId) ?? []
}));

type CountedAnswer = { count: number; error: null };
type OrganisationsQuery = {
	select: () => OrganisationsQuery;
	eq: (column: string, id: string) => OrganisationsQuery;
	in: (column: string, clientIds: string[]) => Promise<CountedAnswer>;
};

function organisationsMadeFor() {
	let askedId = '';
	const query: OrganisationsQuery = {
		select: () => query,
		eq: (_, id) => {
			askedId = id;
			return query;
		},
		in: async (_, clientIds) => {
			const isMadeForThem = askedId === fernhill.id && clientIds.includes(fernhill.clientId);
			return { count: Number(isMadeForThem), error: null };
		}
	};
	return { from: () => query } as never;
}

describe('a portal contact of an organisation', () => {
	it('is a contact of the client the organisation was made for', async () => {
		expect(await isPortalContactOf(organisationsMadeFor(), 'priya', fernhill.id)).toBe(true);
	});

	it('is not a contact of another client, nor someone who is no contact at all', async () => {
		expect(await isPortalContactOf(organisationsMadeFor(), 'priya', '6f1c2d3e-0000-4000-8000-0000000000f2')).toBe(false);
		expect(await isPortalContactOf(organisationsMadeFor(), 'wendell', fernhill.id)).toBe(false);
	});
});
