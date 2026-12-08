import { vi } from 'vitest';

/** The doubles that stand in for a lead's client, its organisation links and the rows that open its organisation. */
export const doubles = {
	getClient: vi.fn(),
	setOrganisationModule: vi.fn(),
	inviteSetUpPerson: vi.fn(),
	findOrganisationLinkById: vi.fn(),
	findOrganisationLinkOfClient: vi.fn(),
	findTopOrganisationNamed: vi.fn(),
	linkOrganisationToClient: vi.fn(),
	createOrganisationForClient: vi.fn()
};
