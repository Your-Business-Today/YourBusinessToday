import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { CallOut } from '$lib/data/phoneLines/callOuts/callOut';
import { callOutRefusals } from '$lib/data/phoneLines/callOuts/callOutMove';
import { callOutTablesAnswering } from './callOutTable.fixture';

const texted = vi.hoisted(() => vi.fn(async () => true));
vi.mock('./sendCallerText', () => ({ sendCallerText: texted, CallerTextKinds: { accepted: 'accepted' } }));
const { moveCallOutOn } = await import('./moveCallOutOn');

const john = { token: 'token-john', name: 'John Reed', number: '+447700900161' };
const waiting: CallOut = {
	id: 'call-out',
	phoneLineId: 'line',
	agentCallId: 'call-1',
	lineNumber: '+447700900141',
	companyName: 'Harbour Lane Consulting',
	message: 'A leak in Flat 4.',
	callerNumber: '+447700900999',
	takenAt: '2026-12-24T03:00:00Z',
	acceptedBy: null,
	finishedAt: null,
	cancelledAt: null
};
const moves = { phone_line_call_outs: [{ id: 'call-out' }] };

beforeEach(() => {
	texted.mockClear();
	texted.mockResolvedValue(true);
});

describe('an engineer moving a call-out on', () => {
	it('texts the caller who accepted it', async () => {
		const { service } = callOutTablesAnswering(moves);
		const moved = await moveCallOutOn(service, waiting, john, { step: 'accept' });
		expect(moved).toEqual({ message: 'Accepted. The caller has been texted that you are on your way.' });
		expect(texted).toHaveBeenCalledWith(service, expect.objectContaining({ to: '+447700900999', body: expect.stringContaining('John has accepted') }));
	});

	it('texts the caller the new name when it is taken over', async () => {
		const { service } = callOutTablesAnswering(moves);
		await moveCallOutOn(service, { ...waiting, acceptedBy: 'Sam Cole' }, john, { step: 'accept' });
		expect(texted).toHaveBeenCalledWith(service, expect.objectContaining({ body: expect.stringContaining('John has accepted') }));
	});

	it.each([
		['has no mobile', { ...waiting, callerNumber: null }, true],
		['cannot be texted', waiting, false]
	])('is told to ring a caller who %s', async (_, callOut, isTexted) => {
		texted.mockResolvedValue(isTexted);
		const { service } = callOutTablesAnswering(moves);
		const moved = await moveCallOutOn(service, callOut, john, { step: 'accept' });
		expect(moved).toEqual({ message: 'Accepted. The caller could not be texted, so please ring them.' });
	});

	it('leaves it with whoever pressed first', async () => {
		const { service } = callOutTablesAnswering({});
		expect(await moveCallOutOn(service, waiting, john, { step: 'accept' })).toBe(callOutRefusals.movedMeanwhile);
		expect(texted).not.toHaveBeenCalled();
	});

	it('finishes and cancels without texting the caller', async () => {
		const { service } = callOutTablesAnswering(moves);
		await moveCallOutOn(service, { ...waiting, acceptedBy: 'John Reed' }, john, { step: 'finish', hasComplaint: 'on' });
		await moveCallOutOn(service, waiting, john, { step: 'cancel' });
		expect(texted).not.toHaveBeenCalled();
	});
});
