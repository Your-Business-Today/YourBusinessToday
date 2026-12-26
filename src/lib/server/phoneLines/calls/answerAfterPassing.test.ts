import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const world = vi.hoisted(() => ({ answeredBy: vi.fn(), logged: vi.fn(), ending: vi.fn(), passOn: vi.fn(), receptionist: vi.fn() }));
vi.mock('../phoneLineCallLog', () => ({ readCallAnsweredBy: world.answeredBy, logCallOutcome: world.logged }));
vi.mock('../receptionist/passOns/passOnRecord', () => ({ recordPassOnOutcome: world.ending, findPhoneCallPassOn: world.passOn }));
vi.mock('./findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => ringingLine }));
vi.mock('./receptionistScript', () => ({ receptionistScript: world.receptionist }));

const { answerAfterPassing } = await import('./answerAfterPassing');
const service = {} as SupabaseClient;
const call = { callSid: 'CA01', caller: '+447700900999', lineNumber: ringingLine.number };
const origin = 'https://ybt.example';

beforeEach(() => {
	vi.clearAllMocks();
	world.answeredBy.mockResolvedValue(null);
	world.passOn.mockResolvedValue({ personName: 'Duty mobile', outcome: 'missed', answeredSeconds: null });
	world.receptionist.mockResolvedValue('<Response><Connect/></Response>');
});

describe('a call the receptionist passed on, once ringing ends', () => {
	it('is logged with how long they spoke when the person took it', async () => {
		world.answeredBy.mockResolvedValue('Duty mobile');
		const script = await answerAfterPassing(service, call, { dialStatus: 'completed', answeredSeconds: 94 }, origin);
		expect(script).toContain('<Hangup/>');
		expect(world.ending).toHaveBeenCalledWith(service, 'CA01', 'answered', 94);
		expect(world.logged).toHaveBeenCalledWith(service, 'CA01', 'answered', 94);
	});

	it.each(['no-answer', 'busy', 'failed', 'completed'])('goes back to the receptionist, which says who was not reached, on %s with nobody pressing', async (dialStatus) => {
		const script = await answerAfterPassing(service, call, { dialStatus, answeredSeconds: 5 }, origin);
		expect(script).toContain('<Connect/>');
		expect(world.ending).toHaveBeenCalledWith(service, 'CA01', 'missed', null);
		const callToTake = { callSid: 'CA01', caller: call.caller, opening: 'not_reached', personNotReached: 'Duty mobile' };
		expect(world.receptionist).toHaveBeenCalledWith(service, ringingLine, callToTake, origin);
		expect(world.logged).not.toHaveBeenCalled();
	});

	it('ends when the caller rang off', async () => {
		const script = await answerAfterPassing(service, call, { dialStatus: 'canceled', answeredSeconds: null }, origin);
		expect(script).toContain('<Hangup/>');
		expect(world.ending).toHaveBeenCalledWith(service, 'CA01', 'caller_hung_up', null);
		expect(world.receptionist).not.toHaveBeenCalled();
	});
});
