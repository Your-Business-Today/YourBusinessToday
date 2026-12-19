import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const record = vi.hoisted(() => ({ handleTaken: 'taken', insertMailHandle: vi.fn(), readMailHandle: vi.fn(), updateMailHandle: vi.fn() }));
const mailboxes = vi.hoisted(() => ({ nameOrganisationMailbox: vi.fn() }));
vi.mock('./mailHandleRecord', () => record);
vi.mock('$lib/server/organisationMailboxes/organisationMailboxes', () => mailboxes);

const { chooseMailHandle } = await import('./chooseMailHandle');

const supabase = {} as SupabaseClient;
const chooser = { organisationId: 'org-1', accountId: 'account-1' };
const address = 'harbour-lane@mail.yourbusiness.today';
const chosen = { organisationId: 'org-1', handle: 'harbour-lane', address, chosenAt: '2026-12-19T09:00:00Z' };

describe('choosing a handle names its address for triage', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		record.readMailHandle.mockResolvedValue(null);
	});

	it('names the new address as one of the organisation’s mailboxes', async () => {
		record.insertMailHandle.mockResolvedValue(chosen);
		expect(await chooseMailHandle(supabase, chooser, 'harbour-lane')).toEqual(chosen);
		expect(mailboxes.nameOrganisationMailbox).toHaveBeenCalledWith(supabase, 'org-1', address, 'account-1');
	});

	it('names nothing when another organisation holds the handle', async () => {
		record.insertMailHandle.mockResolvedValue('taken');
		expect(await chooseMailHandle(supabase, chooser, 'harbour-lane')).toHaveProperty('refusal');
		expect(mailboxes.nameOrganisationMailbox).not.toHaveBeenCalled();
	});
});
