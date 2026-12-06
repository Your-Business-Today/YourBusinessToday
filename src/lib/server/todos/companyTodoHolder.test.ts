import { describe, expect, it, vi } from 'vitest';
import { canHoldCompanyTodo, companyHeldBy } from './companyTodoHolder';
import type { BoardroomDirector } from '$lib/data/boardroomDirector';

const fernhill = '6f1c2d3e-0000-4000-8000-0000000000f1';
const people = { member: 'odile', director: 'bram', formerDirector: 'cass', contact: 'priya', stranger: 'wendell' };

function seat(accountId: string, stoodDownAt: string | null): BoardroomDirector {
	return { id: `${accountId}-seat`, organisationId: fernhill, accountId, name: accountId, namedAt: '2026-10-01T09:00:00Z', stoodDownAt };
}

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('$lib/server/organisations/isAccountOnOrganisation', () => ({
	isAccountOnOrganisation: async (_: unknown, accountId: string, organisationId: string) => organisationId === fernhill && accountId === people.member
}));
vi.mock('$lib/server/boardroom/getDirectorsOfOrganisation', () => ({
	getDirectorsOfOrganisation: async () => [seat(people.director, null), seat(people.formerDirector, '2026-11-01T09:00:00Z')]
}));
vi.mock('$lib/server/portal/isPortalContactOf', () => ({
	isPortalContactOf: async (_: unknown, accountId: string, organisationId: string) => organisationId === fernhill && accountId === people.contact
}));

describe('who may hold a company’s to-do', () => {
	it('is one of its people, one of its sitting Boardroom directors or a portal contact of its client', async () => {
		expect(await canHoldCompanyTodo(people.member, fernhill)).toBe(true);
		expect(await canHoldCompanyTodo(people.director, fernhill)).toBe(true);
		expect(await canHoldCompanyTodo(people.contact, fernhill)).toBe(true);
	});

	it('is not a director who has stood down, nor a stranger to it', async () => {
		expect(await canHoldCompanyTodo(people.formerDirector, fernhill)).toBe(false);
		expect(await canHoldCompanyTodo(people.stranger, fernhill)).toBe(false);
	});

	it('gives a raised to-do the company only when its owner may hold it', async () => {
		expect(await companyHeldBy(people.director, fernhill)).toBe(fernhill);
		expect(await companyHeldBy(people.stranger, fernhill)).toBeNull();
	});
});
