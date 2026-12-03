import { expect } from 'vitest';
import { leadFromEmailActions } from './leadFromEmailActions';
import { register } from '$lib/server/leadsFromEmail/leadRegister.fixture';
import { staff } from '$lib/server/leadsFromEmail/leadEnquiry.fixture';

const [addLeadFromEmailAction] = leadFromEmailActions;
const writes = [register.creatingClient, register.addingContact, register.filing, register.recordingEvent];

export const addLead = (input: Record<string, unknown>) => addLeadFromEmailAction.run(staff, input);
export const expectNothingWritten = () => writes.forEach((write) => expect(write).not.toHaveBeenCalled());
