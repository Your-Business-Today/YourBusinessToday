import { vi } from 'vitest';

vi.mock('$lib/server/filedEmails/findRecordsForEmail', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { findRecordsForEmail: register.findingOwners };
});
vi.mock('$lib/server/clients/findClientByNumber', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { findClientByCompanyNumber: register.findingByNumber, findNumberlessClientByName: register.findingByName };
});
vi.mock('$lib/server/projects/resolveStaffMember', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { resolveStaffMember: register.resolvingStaff };
});
vi.mock('$lib/server/clients/createClient', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { createClient: register.creatingClient };
});
vi.mock('$lib/server/clients/addClientContact', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { addClientContact: register.addingContact };
});
vi.mock('$lib/server/people/findPerson', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { findPersonByEmail: register.findingPerson };
});
vi.mock('$lib/server/filedEmails/fileEmail', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { fileEmail: register.filing };
});
vi.mock('$lib/server/clients/recordClientEvent', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { recordClientEvent: register.recordingEvent };
});
vi.mock('$lib/server/clients/getClient', async () => {
	const { register } = await import('$lib/server/leadsFromEmail/leadRegister.fixture');
	return { getClient: register.gettingClient };
});
