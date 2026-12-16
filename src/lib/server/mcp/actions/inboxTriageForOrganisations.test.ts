import { beforeEach, describe, expect, it, vi } from 'vitest';
import { inboxTriageActions } from './inboxTriageActions';
import type { McpCaller } from '../resolveMcpCaller';

const staff = { accountId: 'staff-1', supabase: {} } as unknown as McpCaller;
const decision = { messageId: '18c2f0a9b1d3e4f5', threadId: '18c2f0a9b1d3e4f0', outcome: 'set_aside' };
const noOutcomes = { filed: 0, new_lead: 0, task: 0, todo: 0, set_aside: 0 };
const acme = { id: '11111111-1111-1111-1111-111111111111', name: 'Acme Plumbing' };

const { reading, recording, keeping } = vi.hoisted(() => ({ reading: vi.fn(), recording: vi.fn(), keeping: vi.fn() }));
vi.mock('$lib/server/emailTriage/readInboxTriage', () => ({ readInboxTriage: reading }));
vi.mock('$lib/server/emailTriage/recordTriageDecisions', () => ({ recordTriageDecisions: recording }));
vi.mock('$lib/server/organisationMailboxes/mailboxOrganisation', () => ({ mailboxKeeperFor: keeping }));

function run(actionName: string, input: Record<string, unknown>) {
	const action = inboxTriageActions.find((candidate) => candidate.name === actionName);
	return action!.run(staff, input);
}

describe("triaging an organisation's mailbox", () => {
	const office = 'office@acmeplumbing.co.uk';

	beforeEach(() => {
		vi.clearAllMocks();
		keeping.mockResolvedValue({ organisation: acme, organisationId: acme.id });
	});

	it("says whose mailbox it is and to file under that organisation's own records", async () => {
		reading.mockResolvedValue({ mailbox: office, lastDecidedAt: null, recentMessageIds: [], recentCount: 0, countsByOutcome: noOutcomes });
		const answer = String(await run('read_inbox_triage', { mailbox: office }));
		expect(answer).toContain("Acme Plumbing's mailbox");
		expect(answer).toContain(acme.id);
		expect(answer).toContain('file_email_to_organisation_record');
	});

	it('keeps each decision with the organisation whose mailbox it is', async () => {
		recording.mockResolvedValue({ recordedMessageIds: ['18c2f0a9b1d3e4f5'], decidedBeforeMessageIds: [] });
		await run('record_triage_decision', { mailbox: office, decisions: [decision] });
		expect(recording).toHaveBeenCalledWith(staff.supabase, [{ mailbox: office, ...decision, filedEmailId: null, note: '' }], 'staff-1', acme.id);
	});

	it('refuses a mailbox no organisation the caller is on has named, before reading or writing', async () => {
		keeping.mockResolvedValue('not named');
		expect(await run('read_inbox_triage', { mailbox: office })).toBe('not named');
		expect(await run('record_triage_decision', { mailbox: office, decisions: [decision] })).toBe('not named');
		expect(reading).not.toHaveBeenCalled();
		expect(recording).not.toHaveBeenCalled();
	});
});
