import './leadFromEmailMocks';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { addLead, expectNothingWritten } from './leadFromEmailSteps.fixture';
import { register } from '$lib/server/leadsFromEmail/leadRegister.fixture';
import { clientId, enquiry, filedEmailId, personId, staff, standUpEmptyRegister } from '$lib/server/leadsFromEmail/leadEnquiry.fixture';

beforeEach(() => {
	vi.clearAllMocks();
	standUpEmptyRegister(register);
});

describe('adding a new lead from an email', () => {
	it('puts the company on the register, lists the sender as its main contact and files the email under it', async () => {
		const answer = String(await addLead({ ...enquiry, companyNumber: '1234567' }));
		expect(answer).toContain('Acme Ltd is on the register as a lead, brought in by James');
		expect(answer).toContain(filedEmailId);
		expect(answer).toContain('YBT/Acme Ltd');
		const numbered = { name: 'Acme Ltd', ownerId: 'staff-1', profile: expect.objectContaining({ companyNumber: '01234567' }) };
		expect(register.creatingClient).toHaveBeenCalledWith(staff.supabase, expect.objectContaining(numbered), 'staff-1');
		const mainContact = { name: 'Joanne Smith', email: 'joanne@acme.example', phone: '01234 567890', isPrimary: true };
		expect(register.addingContact).toHaveBeenCalledWith(staff.supabase, clientId, expect.objectContaining(mainContact), 'staff-1');
		const filed = { clientId, personId, direction: 'received', subject: 'Help with our bookings' };
		expect(register.filing).toHaveBeenCalledWith(staff.supabase, expect.objectContaining(filed), 'staff-1');
		const source = expect.objectContaining({ channel: 'Email' });
		expect(register.recordingEvent).toHaveBeenCalledWith(staff.supabase, clientId, 'enquiry_received', source, 'staff-1');
	});

	it('names a private individual as the lead after the person who wrote', async () => {
		const { companyName: _companyLeftOut, ...fromThemselves } = enquiry;
		await addLead({ ...fromThemselves, isPrivateIndividual: true });
		const named = expect.objectContaining({ name: 'Joanne Smith' });
		expect(register.creatingClient).toHaveBeenCalledWith(staff.supabase, named, 'staff-1');
		expect(register.findingByName).not.toHaveBeenCalled();
	});
});
