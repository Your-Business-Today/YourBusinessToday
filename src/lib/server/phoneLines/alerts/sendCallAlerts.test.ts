import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { EmailDelivery } from '$lib/data/emailDelivery';
import type { LineDay } from '$lib/data/phoneLines/alerts/callAlertPlan';

const held = vi.hoisted(() => ({ lines: [] as LineDay[], delivery: 'sent' as EmailDelivery }));
const emailed = vi.hoisted(() => vi.fn(async () => held.delivery));
const inserted = vi.hoisted(() => vi.fn(async () => ({ error: null })));
vi.mock('./readTodayOnEachLine', () => ({ readTodayOnEachLine: async () => held.lines }));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({ sendTransactionalEmail: emailed }));

const { sendCallAlerts } = await import('./sendCallAlerts');

const service = { from: () => ({ insert: inserted }) } as unknown as SupabaseClient;
const quietLine: LineDay = {
	lineId: 'line-1013',
	organisationId: 'organisation-jpfp',
	lineCode: '1013',
	lineName: 'Jewel Passive Fire 1013',
	companyName: 'Jewel Passive Fire Protection',
	mailbox: 'info@jpfp.example',
	closesAt: '16:00',
	closures: [],
	callsToday: 0,
	agentCallsToday: [],
	alertedCallIds: [],
	isQuietDayAlerted: false
};
const mondayAfterClosing = new Date('2026-12-21T16:00:00Z');

beforeEach(() => {
	held.delivery = 'sent';
	emailed.mockClear();
	inserted.mockClear();
});

describe("telling a line's company what went wrong today", () => {
	it("emails the line's mailbox and records the quiet day, so it is told once", async () => {
		held.lines = [quietLine];
		expect(await sendCallAlerts(service, mondayAfterClosing)).toEqual({ sentCount: 1, notes: [] });
		expect(emailed).toHaveBeenCalledWith(expect.objectContaining({ to: 'info@jpfp.example', text: expect.stringContaining('/calls/failures') }));
		expect(inserted).toHaveBeenCalledWith([{ phone_line_id: 'line-1013', sent_to: 'info@jpfp.example', kind: 'quiet_day', quiet_day: '2026-12-21' }]);
	});

	it('records nothing when the email did not go, so the next run tells it', async () => {
		held.lines = [quietLine];
		held.delivery = 'failed';
		const alerting = await sendCallAlerts(service, mondayAfterClosing);
		expect(alerting.sentCount).toBe(0);
		expect(alerting.notes).toEqual(['line 1013: alert failed, told again next run']);
		expect(inserted).not.toHaveBeenCalled();
	});

	it('sends nothing when every line is well', async () => {
		held.lines = [{ ...quietLine, callsToday: 4 }];
		expect(await sendCallAlerts(service, mondayAfterClosing)).toEqual({ sentCount: 0, notes: [] });
		expect(emailed).not.toHaveBeenCalled();
	});
});
