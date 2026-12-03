import { vi } from 'vitest';

export const register = {
	findingOwners: vi.fn(),
	findingByNumber: vi.fn(),
	findingByName: vi.fn(),
	resolvingStaff: vi.fn(),
	creatingClient: vi.fn(),
	addingContact: vi.fn(),
	findingPerson: vi.fn(),
	filing: vi.fn(),
	recordingEvent: vi.fn(),
	gettingClient: vi.fn()
};
