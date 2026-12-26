import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { dutyMobile, ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const world = vi.hoisted(() => ({
	receptionist: vi.fn(), isOnLine: vi.fn(), line: vi.fn(), people: vi.fn(), keep: vi.fn(), ending: vi.fn(), network: vi.fn(), sid: vi.fn()
}));
vi.mock('../receptionistRecord', () => ({ findReceptionistOnLine: world.receptionist }));
vi.mock('../../phoneLineCallLog', () => ({ isCallOnLine: world.isOnLine }));
vi.mock('../../calls/findPhoneLineById', () => ({ findPhoneLineById: world.line }));
vi.mock('./readPeopleTakingCalls', () => ({ readPeopleTakingCalls: world.people }));
vi.mock('./passOnRecord', () => ({ keepPassOn: world.keep, recordPassOnOutcome: world.ending }));
vi.mock('../../calls/telephonySecrets', () => ({ twilioAccountSid: world.sid, twilioAuthToken: () => 'made-up-token' }));

const { passCallOn } = await import('./passCallOn');
const service = {} as SupabaseClient;
const given = { callId: 'conv_01', callSid: 'CA01', personName: 'duty mobile' };
const ask = () => passCallOn(service, 'line', given, 'https://ybt.example', new Date());

beforeEach(() => {
	vi.clearAllMocks();
	vi.stubGlobal('fetch', world.network);
	world.receptionist.mockResolvedValue({ isAnswering: true });
	world.isOnLine.mockResolvedValue(true);
	world.line.mockResolvedValue(ringingLine);
	world.people.mockResolvedValue([dutyMobile]);
	world.keep.mockResolvedValue(true);
	world.network.mockResolvedValue(new Response('{}'));
	world.sid.mockReturnValue('AC01');
});

describe('a caller the receptionist passes on', () => {
	it('rings the person named, who presses to take it, on the live call itself', async () => {
		expect(await ask()).toMatchObject({ passed: true });
		expect(world.keep).toHaveBeenCalledWith(service, 'line', { ...given, personName: dutyMobile.name });
		const { network } = world;
		const { calls } = network.mock;
		const [address, request] = calls[0];
		const script = request.body.get('Twiml');
		expect(address).toBe('https://api.twilio.com/2010-04-01/Accounts/AC01/Calls/CA01.json');
		expect(script).toContain(`<Number url="https://ybt.example/api/phone-lines/calls/screening?line=2041" method="POST">${dutyMobile.number}</Number>`);
		expect(script).toContain('action="https://ybt.example/api/phone-lines/calls/passing-ended"');
	});

	it.each([
		['the receptionist is stopped', () => world.receptionist.mockResolvedValue({ isAnswering: false })],
		['the call is not on the line', () => world.isOnLine.mockResolvedValue(false)],
		['the person is not taking calls now, or is not on the list', () => world.people.mockResolvedValue([])],
		['the call was passed on before', () => world.keep.mockResolvedValue(false)]
	])('stays with the receptionist, nobody rung, when %s', async (_, arrange) => {
		arrange();
		expect(await ask()).toMatchObject({ passed: false });
		expect(world.network).not.toHaveBeenCalled();
	});

	it.each([
		['refuses', () => world.network.mockResolvedValue(new Response('', { status: 404 }))],
		['does not answer', () => world.network.mockRejectedValue(new Error('timed out'))],
		['is not set up', () => world.sid.mockReturnValue(null)]
	])('stays with the receptionist, and is noted as not rung, when the phone network %s', async (_, arrange) => {
		arrange();
		expect(await ask()).toMatchObject({ passed: false });
		expect(world.ending).toHaveBeenCalledWith(service, 'CA01', 'not_rung', null);
	});
});
